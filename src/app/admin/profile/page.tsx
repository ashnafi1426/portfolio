import { prisma } from '@/lib/prisma';
import { ProfileManager } from '@/components/admin/ProfileManager';

export const dynamic = 'force-dynamic';

export default async function AdminProfilePage() {
  const profile = await prisma.profile.findUnique({ where: { id: 'singleton' } });

  const resolved = profile ?? {
    name: 'Ashenafi Sileshi',
    role: 'Full-Stack Web and Mobile App Developer',
    headline: 'Building the systems businesses run on.',
    heroSentence:
      "I'm Ashenafi Sileshi, a full-stack engineer building ERP platforms, multi-tenant SaaS, and workflow automation.",
    aboutText: '',
    photoUrl: '/images/Ashu.jpg',
    location: 'Addis Ababa / Kombolcha, Ethiopia',
    timezone: 'UTC+3',
    availability: 'Available for new projects',
    publicEmail: 'ashenafisileshi7@gmail.com',
    phone: '',
    githubUrl: '',
    linkedinUrl: '',
    telegramUrl: '',
    cvUrl: '/cv/Ashenafi_Sileshi_CV.jpg',
    yearsExperience: '3+',
    systemsShipped: '10+',
    clientSatisfaction: '100%',
  };

  return <ProfileManager initialProfile={resolved} />;
}
