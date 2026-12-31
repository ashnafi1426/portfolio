import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { passwordResetConfirmSchema, passwordResetRequestSchema } from '@/lib/validations';
import { checkRateLimit } from '@/lib/rate-limit';
import { sendPlainEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.token) {
      const parsed = passwordResetConfirmSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || 'Invalid reset request.' },
          { status: 400 }
        );
      }

      const tokenHash = crypto.createHash('sha256').update(parsed.data.token).digest('hex');
      const user = await prisma.user.findFirst({
        where: {
          passwordResetToken: tokenHash,
          passwordResetExpires: { gt: new Date() },
        },
      });

      if (!user) {
        return NextResponse.json(
          { error: 'Reset link is invalid or has expired.' },
          { status: 400 }
        );
      }

      const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
      await prisma.$transaction([
        prisma.user.update({
          where: { id: user.id },
          data: {
            passwordHash,
            passwordResetToken: null,
            passwordResetExpires: null,
            failedLoginAttempts: 0,
            lockedUntil: null,
          },
        }),
        prisma.adminSession.updateMany({
          where: { userId: user.id, revokedAt: null },
          data: { revokedAt: new Date() },
        }),
        prisma.activityLog.create({
          data: {
            userId: user.id,
            action: 'SECURITY',
            entityType: 'User',
            entityId: user.id,
            summary: 'Password reset completed',
          },
        }),
      ]);

      return NextResponse.json({ ok: true });
    }

    const parsed = passwordResetRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    }

    const rate = checkRateLimit(`pw-reset:${parsed.data.email}`, 3, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many reset requests. Please wait 15 minutes.' },
        { status: 429 }
      );
    }

    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (user && user.role === 'ADMIN') {
      const rawToken = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

      await prisma.user.update({
        where: { id: user.id },
        data: {
          passwordResetToken: tokenHash,
          passwordResetExpires: new Date(Date.now() + 30 * 60 * 1000),
        },
      });

      const baseUrl = process.env.AUTH_URL || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
      const resetUrl = `${baseUrl}/login?reset=${rawToken}`;

      await sendPlainEmail({
        to: user.email,
        subject: 'Portfolio Admin Password Reset',
        text: `Use this link within 30 minutes to reset your admin password:\n\n${resetUrl}\n\nIf you did not request this, ignore this email.`,
      });
    }

    // Always return ok to avoid email enumeration
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unable to process password reset.' }, { status: 500 });
  }
}
