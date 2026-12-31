import { prisma } from '@/lib/prisma';
import { MediaManager } from '@/components/admin/MediaManager';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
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

  return <MediaManager initialItems={items} />;
}
