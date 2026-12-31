import { NextRequest, NextResponse } from 'next/server';
import { put, del } from '@vercel/blob';
import { mkdir, writeFile, unlink } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/admin-guard';
import { logActivity } from '@/lib/data';

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

function detectMagicMime(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return 'image/jpeg';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return 'image/png';
  }
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }
  // PDF: %PDF-
  if (buf.subarray(0, 5).toString('ascii') === '%PDF-') {
    return 'application/pdf';
  }
  return null;
}

export async function GET() {
  try {
    await requireAdmin();
    const [media, profile, settings, projects, projectImages] = await Promise.all([
      prisma.media.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.profile.findUnique({ where: { id: 'singleton' }, select: { photoUrl: true, cvUrl: true } }),
      prisma.siteSettings.findUnique({ where: { id: 'singleton' }, select: { shareImage: true } }),
      prisma.project.findMany({ select: { coverImage: true } }),
      prisma.projectImage.findMany({ select: { url: true } }),
    ]);

    const usedUrls = new Set<string>(
      [
        profile?.photoUrl,
        profile?.cvUrl,
        settings?.shareImage,
        ...projects.map((p) => p.coverImage),
        ...projectImages.map((pi) => pi.url),
      ].filter((u): u is string => Boolean(u))
    );

    const items = media.map((m) => ({
      ...m,
      inUse: usedUrls.has(m.url),
    }));

    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    const formData = await request.formData();
    const file = formData.get('file');
    const altText = String(formData.get('altText') || '').trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'File exceeds the 4 MB limit.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const detectedMime = detectMagicMime(buffer);

    if (!detectedMime) {
      return NextResponse.json(
        { error: 'Unsupported file type. Only JPG, PNG, WebP, and PDF are allowed.' },
        { status: 400 }
      );
    }

    if (detectedMime.startsWith('image/') && !altText) {
      return NextResponse.json(
        { error: 'Alt text is required for uploaded images.' },
        { status: 400 }
      );
    }

    const safeExt =
      detectedMime === 'image/jpeg'
        ? 'jpg'
        : detectedMime === 'image/png'
          ? 'png'
          : detectedMime === 'image/webp'
            ? 'webp'
            : 'pdf';

    const baseName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(0, 60);
    const uniqueName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${baseName}.${safeExt}`;

    let url = '';
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`portfolio/${uniqueName}`, buffer, {
        access: 'public',
        contentType: detectedMime,
      });
      url = blob.url;
    } else if (process.env.VERCEL) {
      url = `data:${detectedMime};base64,${buffer.toString('base64')}`;
    } else {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadDir, { recursive: true });
      await writeFile(path.join(uploadDir, uniqueName), buffer);
      url = `/uploads/${uniqueName}`;
    }

    const created = await prisma.media.create({
      data: {
        filename: file.name,
        url,
        mimeType: detectedMime,
        sizeBytes: file.size,
        altText: altText || file.name,
      },
    });

    await logActivity({
      userId: admin.userId,
      action: 'CREATE',
      entityType: 'Media',
      entityId: created.id,
      summary: `Uploaded file "${created.filename}"`,
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    console.error('Media upload error:', err);
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to upload file.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const admin = await requireAdmin();
    const { id } = (await request.json()) as { id?: string };
    if (!id) {
      return NextResponse.json({ error: 'Media ID is required.' }, { status: 400 });
    }

    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) {
      return NextResponse.json({ error: 'File not found.' }, { status: 404 });
    }

    if (media.url.includes('public.blob.vercel-storage.com') && process.env.BLOB_READ_WRITE_TOKEN) {
      await del(media.url);
    } else if (media.url.startsWith('/uploads/')) {
      const localPath = path.join(process.cwd(), 'public', media.url);
      await unlink(localPath).catch(() => {});
    }

    await prisma.media.delete({ where: { id } });
    await logActivity({
      userId: admin.userId,
      action: 'DELETE',
      entityType: 'Media',
      entityId: id,
      summary: `Deleted media "${media.filename}"`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof Error && (err.message === 'UNAUTHORIZED' || err.message === 'FORBIDDEN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to delete file.' }, { status: 500 });
  }
}
