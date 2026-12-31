'use server';

import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { authenticator } from 'otplib';
import QRCode from 'qrcode';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-guard';
import { logActivity } from '@/lib/data';
import { checkRateLimit } from '@/lib/rate-limit';
import { sendPlainEmail } from '@/lib/email';
import {
  accountEmailSchema,
  accountPasswordSchema,
  contactMessageSchema,
  profileSchema,
  projectSchema,
  serviceSchema,
  siteSettingsSchema,
  skillSchema,
} from '@/lib/validations';

export type ActionResult<T = unknown> =
  | { ok: true; data?: T }
  | { ok: false; error: string };

function revalidateAllPublicAndAdmin() {
  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/projects');
  revalidatePath('/admin/services');
  revalidatePath('/admin/skills');
  revalidatePath('/admin/profile');
  revalidatePath('/admin/settings');
  revalidatePath('/admin/messages');
  revalidatePath('/admin/media');
  revalidatePath('/admin/account');
}

function handleActionError(err: unknown, fallback: string): { ok: false; error: string } {
  if (err instanceof Error) {
    if (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN' || err.message === 'SESSION_REVOKED') {
      return { ok: false, error: 'Authentication required. Please sign in again.' };
    }
  }
  return { ok: false, error: fallback };
}

/* ===========================
 * PROJECTS
 * =========================== */
export async function createProjectAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdmin();
    const parsed = projectSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid project data.' };
    }

    const existingSlug = await prisma.project.findUnique({
      where: { slug: parsed.data.slug },
      select: { id: true },
    });
    if (existingSlug) {
      return { ok: false, error: 'A project with this slug already exists. Choose a unique slug.' };
    }

    const { screenshots, ...rest } = parsed.data;
    const created = await prisma.project.create({
      data: {
        ...rest,
        subtitle: rest.subtitle || null,
        demoUrl: rest.demoUrl || null,
        sourceUrl: rest.sourceUrl || null,
        screenshots: {
          create: screenshots.map((s, idx) => ({
            url: s.url,
            altText: s.altText || `${rest.title} screenshot`,
            caption: s.caption || null,
            sortOrder: idx,
          })),
        },
      },
    });

    await logActivity({
      userId: admin.userId,
      action: 'CREATE',
      entityType: 'Project',
      entityId: created.id,
      summary: `Created project "${created.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true, data: { id: created.id } };
  } catch (err) {
    return handleActionError(err, 'Could not create project.');
  }
}

export async function updateProjectAction(
  id: string,
  input: unknown
): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdmin();
    const parsed = projectSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid project data.' };
    }

    const existingSlug = await prisma.project.findFirst({
      where: { slug: parsed.data.slug, NOT: { id } },
      select: { id: true },
    });
    if (existingSlug) {
      return { ok: false, error: 'Another project already uses this slug.' };
    }

    const { screenshots, ...rest } = parsed.data;
    const updated = await prisma.$transaction(async (tx) => {
      await tx.projectImage.deleteMany({ where: { projectId: id } });
      return tx.project.update({
        where: { id },
        data: {
          ...rest,
          subtitle: rest.subtitle || null,
          demoUrl: rest.demoUrl || null,
          sourceUrl: rest.sourceUrl || null,
          screenshots: {
            create: screenshots.map((s, idx) => ({
              url: s.url,
              altText: s.altText || `${rest.title} screenshot`,
              caption: s.caption || null,
              sortOrder: idx,
            })),
          },
        },
      });
    });

    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'Project',
      entityId: updated.id,
      summary: `Updated project "${updated.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true, data: { id: updated.id } };
  } catch (err) {
    return handleActionError(err, 'Could not update project.');
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const existing = await prisma.project.findUnique({ where: { id }, select: { title: true } });
    if (!existing) return { ok: false, error: 'Project not found.' };

    await prisma.project.delete({ where: { id } });
    await logActivity({
      userId: admin.userId,
      action: 'DELETE',
      entityType: 'Project',
      entityId: id,
      summary: `Deleted project "${existing.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not delete project.');
  }
}

export async function moveProjectOrderAction(
  id: string,
  direction: 'up' | 'down'
): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const projects = await prisma.project.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: { id: true, sortOrder: true, title: true },
    });

    const idx = projects.findIndex((p) => p.id === id);
    if (idx === -1) return { ok: false, error: 'Project not found.' };
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= projects.length) return { ok: true };

    const reordered = [...projects];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(swapIdx, 0, moved);

    await prisma.$transaction(
      reordered.map((p, index) =>
        prisma.project.update({ where: { id: p.id }, data: { sortOrder: index + 1 } })
      )
    );

    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'Project',
      entityId: id,
      summary: `Reordered project "${moved.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not reorder project.');
  }
}

/* ===========================
 * SERVICES
 * =========================== */
export async function createServiceAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdmin();
    const parsed = serviceSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid service data.' };
    }

    const created = await prisma.service.create({ data: parsed.data });
    await logActivity({
      userId: admin.userId,
      action: 'CREATE',
      entityType: 'Service',
      entityId: created.id,
      summary: `Created service "${created.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true, data: { id: created.id } };
  } catch (err) {
    return handleActionError(err, 'Could not create service.');
  }
}

export async function updateServiceAction(
  id: string,
  input: unknown
): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdmin();
    const parsed = serviceSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid service data.' };
    }

    const updated = await prisma.service.update({ where: { id }, data: parsed.data });
    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'Service',
      entityId: updated.id,
      summary: `Updated service "${updated.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true, data: { id: updated.id } };
  } catch (err) {
    return handleActionError(err, 'Could not update service.');
  }
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const existing = await prisma.service.findUnique({ where: { id }, select: { title: true } });
    if (!existing) return { ok: false, error: 'Service not found.' };

    await prisma.service.delete({ where: { id } });
    await logActivity({
      userId: admin.userId,
      action: 'DELETE',
      entityType: 'Service',
      entityId: id,
      summary: `Deleted service "${existing.title}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not delete service.');
  }
}

/* ===========================
 * SKILLS
 * =========================== */
export async function createSkillAction(input: unknown): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdmin();
    const parsed = skillSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid skill data.' };
    }

    const duplicate = await prisma.skill.findFirst({
      where: { name: { equals: parsed.data.name, mode: 'insensitive' } },
      select: { id: true },
    });
    if (duplicate) {
      return { ok: false, error: `Skill "${parsed.data.name}" already exists.` };
    }

    const created = await prisma.skill.create({
      data: {
        ...parsed.data,
        badge: parsed.data.badge || null,
        icon: parsed.data.icon || null,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: 'CREATE',
      entityType: 'Skill',
      entityId: created.id,
      summary: `Added skill "${created.name}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true, data: { id: created.id } };
  } catch (err) {
    return handleActionError(err, 'Could not create skill.');
  }
}

export async function updateSkillAction(
  id: string,
  input: unknown
): Promise<ActionResult<{ id: string }>> {
  try {
    const admin = await requireAdmin();
    const parsed = skillSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid skill data.' };
    }

    const duplicate = await prisma.skill.findFirst({
      where: { name: { equals: parsed.data.name, mode: 'insensitive' }, NOT: { id } },
      select: { id: true },
    });
    if (duplicate) {
      return { ok: false, error: `Another skill named "${parsed.data.name}" already exists.` };
    }

    const updated = await prisma.skill.update({
      where: { id },
      data: {
        ...parsed.data,
        badge: parsed.data.badge || null,
        icon: parsed.data.icon || null,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'Skill',
      entityId: updated.id,
      summary: `Updated skill "${updated.name}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true, data: { id: updated.id } };
  } catch (err) {
    return handleActionError(err, 'Could not update skill.');
  }
}

export async function deleteSkillAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const existing = await prisma.skill.findUnique({ where: { id }, select: { name: true } });
    if (!existing) return { ok: false, error: 'Skill not found.' };

    await prisma.skill.delete({ where: { id } });
    await logActivity({
      userId: admin.userId,
      action: 'DELETE',
      entityType: 'Skill',
      entityId: id,
      summary: `Deleted skill "${existing.name}"`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not delete skill.');
  }
}

/* ===========================
 * PROFILE & SITE SETTINGS
 * =========================== */
export async function updateProfileAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = profileSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid profile data.' };
    }

    await prisma.profile.upsert({
      where: { id: 'singleton' },
      update: {
        ...parsed.data,
        phone: parsed.data.phone || null,
        githubUrl: parsed.data.githubUrl || null,
        linkedinUrl: parsed.data.linkedinUrl || null,
        telegramUrl: parsed.data.telegramUrl || null,
        cvUrl: parsed.data.cvUrl || null,
      },
      create: {
        id: 'singleton',
        ...parsed.data,
        phone: parsed.data.phone || null,
        githubUrl: parsed.data.githubUrl || null,
        linkedinUrl: parsed.data.linkedinUrl || null,
        telegramUrl: parsed.data.telegramUrl || null,
        cvUrl: parsed.data.cvUrl || null,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'Profile',
      entityId: 'singleton',
      summary: 'Updated public profile, hero, and About content',
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not save profile.');
  }
}

export async function updateSiteSettingsAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = siteSettingsSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid site settings.' };
    }

    await prisma.siteSettings.upsert({
      where: { id: 'singleton' },
      update: parsed.data,
      create: { id: 'singleton', ...parsed.data },
    });

    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'SiteSettings',
      entityId: 'singleton',
      summary: 'Updated site metadata and section visibility',
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not save site settings.');
  }
}

/* ===========================
 * CONTACT MESSAGES (PUBLIC + ADMIN)
 * =========================== */
export async function submitContactMessageAction(input: unknown): Promise<ActionResult> {
  try {
    const parsed = contactMessageSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Please check your input.' };
    }

    // Honeypot triggered -> silently accept without storing
    if (parsed.data.website && parsed.data.website.length > 0) {
      return { ok: true };
    }

    const rate = checkRateLimit(`contact:${parsed.data.email}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return { ok: false, error: 'Too many messages sent. Please wait a few minutes.' };
    }

    const saved = await prisma.message.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        projectType: parsed.data.projectType || null,
        budget: parsed.data.budget || null,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
        status: 'UNREAD',
      },
    });

    const recipient = process.env.CONTACT_TO_EMAIL || process.env.ADMIN_EMAIL;
    if (recipient) {
      const emailResult = await sendPlainEmail({
        to: recipient,
        replyTo: parsed.data.email,
        subject: `[Portfolio Inquiry] ${parsed.data.subject || parsed.data.projectType || 'New Message'} from ${parsed.data.name}`,
        text: [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          parsed.data.projectType ? `Project Type: ${parsed.data.projectType}` : null,
          parsed.data.budget ? `Budget: ${parsed.data.budget}` : null,
          '',
          parsed.data.message,
        ]
          .filter(Boolean)
          .join('\n'),
      });

      await prisma.message.update({
        where: { id: saved.id },
        data: {
          emailSent: emailResult.sent,
          emailError: emailResult.error || null,
        },
      });
    }

    revalidatePath('/admin');
    revalidatePath('/admin/messages');
    return { ok: true };
  } catch {
    return { ok: false, error: 'Unable to send your message right now. Please try again.' };
  }
}

export async function updateMessageStatusAction(
  id: string,
  status: 'UNREAD' | 'READ' | 'ARCHIVED'
): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    await prisma.message.update({ where: { id }, data: { status } });
    await logActivity({
      userId: admin.userId,
      action: 'UPDATE',
      entityType: 'Message',
      entityId: id,
      summary: `Marked message as ${status.toLowerCase()}`,
    });
    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not update message status.');
  }
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    await prisma.message.delete({ where: { id } });
    await logActivity({
      userId: admin.userId,
      action: 'DELETE',
      entityType: 'Message',
      entityId: id,
      summary: 'Deleted contact message',
    });
    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not delete message.');
  }
}

/* ===========================
 * ACCOUNT & 2FA
 * =========================== */
export async function updateAccountEmailAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = accountEmailSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid email update.' };
    }

    const user = await prisma.user.findUnique({ where: { id: admin.userId } });
    if (!user) return { ok: false, error: 'Account not found.' };

    const valid = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
    if (!valid) return { ok: false, error: 'Current password is incorrect.' };

    await prisma.user.update({
      where: { id: user.id },
      data: { email: parsed.data.email },
    });

    await logActivity({
      userId: admin.userId,
      action: 'SECURITY',
      entityType: 'User',
      entityId: user.id,
      summary: `Updated admin email to ${parsed.data.email}`,
    });

    revalidateAllPublicAndAdmin();
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not update email.');
  }
}

export async function updateAccountPasswordAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = accountPasswordSchema.safeParse(input);
    if (!parsed.success) {
      return { ok: false, error: parsed.error.issues[0]?.message || 'Invalid password.' };
    }

    const user = await prisma.user.findUnique({ where: { id: admin.userId } });
    if (!user) return { ok: false, error: 'Account not found.' };

    const valid = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
    if (!valid) return { ok: false, error: 'Current password is incorrect.' };

    const newHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    await logActivity({
      userId: admin.userId,
      action: 'SECURITY',
      entityType: 'User',
      entityId: user.id,
      summary: 'Changed admin password',
    });

    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not update password.');
  }
}

export async function revokeOtherSessionsAction(): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    await prisma.adminSession.updateMany({
      where: {
        userId: admin.userId,
        revokedAt: null,
        ...(admin.tokenId ? { NOT: { tokenId: admin.tokenId } } : {}),
      },
      data: { revokedAt: new Date() },
    });

    await logActivity({
      userId: admin.userId,
      action: 'SECURITY',
      entityType: 'AdminSession',
      summary: 'Signed out of all other admin sessions',
    });

    revalidatePath('/admin/account');
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not revoke other sessions.');
  }
}

export async function setupTwoFactorAction(): Promise<
  ActionResult<{ secret: string; qrDataUrl: string }>
> {
  try {
    const admin = await requireAdmin();
    const secret = authenticator.generateSecret();
    const otpauth = authenticator.keyuri(admin.email, 'Portfolio Admin', secret);
    const qrDataUrl = await QRCode.toDataURL(otpauth);

    await prisma.user.update({
      where: { id: admin.userId },
      data: { twoFactorSecret: secret },
    });

    return { ok: true, data: { secret, qrDataUrl } };
  } catch (err) {
    return handleActionError(err, 'Could not initialize 2FA.');
  }
}

export async function enableTwoFactorAction(
  code: string
): Promise<ActionResult<{ recoveryCodes: string[] }>> {
  try {
    const admin = await requireAdmin();
    const user = await prisma.user.findUnique({ where: { id: admin.userId } });
    if (!user?.twoFactorSecret) {
      return { ok: false, error: 'Start 2FA setup first.' };
    }

    const valid = authenticator.check(code.trim(), user.twoFactorSecret);
    if (!valid) {
      return { ok: false, error: 'Invalid verification code.' };
    }

    const recoveryCodes = Array.from({ length: 8 }, () =>
      crypto.randomBytes(4).toString('hex').toUpperCase()
    );

    await prisma.user.update({
      where: { id: user.id },
      data: { twoFactorEnabled: true, recoveryCodes },
    });

    await logActivity({
      userId: admin.userId,
      action: 'SECURITY',
      entityType: 'User',
      entityId: user.id,
      summary: 'Enabled two-factor authentication',
    });

    revalidatePath('/admin/account');
    return { ok: true, data: { recoveryCodes } };
  } catch (err) {
    return handleActionError(err, 'Could not enable 2FA.');
  }
}

export async function disableTwoFactorAction(): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    await prisma.user.update({
      where: { id: admin.userId },
      data: { twoFactorEnabled: false, twoFactorSecret: null, recoveryCodes: [] },
    });

    await logActivity({
      userId: admin.userId,
      action: 'SECURITY',
      entityType: 'User',
      entityId: admin.userId,
      summary: 'Disabled two-factor authentication',
    });

    revalidatePath('/admin/account');
    return { ok: true };
  } catch (err) {
    return handleActionError(err, 'Could not disable 2FA.');
  }
}
