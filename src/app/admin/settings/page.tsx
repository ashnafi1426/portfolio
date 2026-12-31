import { prisma } from '@/lib/prisma';
import { SettingsManager } from '@/components/admin/SettingsManager';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 'singleton' } });

  const resolved = settings ?? {
    siteTitle: 'Ashenafi Sileshi | Full-Stack Web and Mobile App Developer',
    metaDescription:
      'Full-stack web and mobile app developer building scalable web applications, APIs, and modern digital systems.',
    keywords: 'Ashenafi Sileshi, Full-Stack Web and Mobile App Developer',
    shareImage: '/images/Ashu.jpg',
    footerText: 'Engineering full-stack web platforms, scalable APIs, and clean digital experiences.',
    showHero: true,
    showTechStrip: true,
    showAbout: true,
    showProjects: true,
    showSkills: true,
    showProcess: true,
    showResume: true,
    showServices: true,
    showContact: true,
  };

  return <SettingsManager initialSettings={resolved} />;
}
