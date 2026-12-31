import type { Metadata } from 'next';
import { getPublicPortfolioData } from '@/lib/data';
import { Header } from '@/components/public/Header';
import { Hero } from '@/components/public/Hero';
import { TechStrip } from '@/components/public/TechStrip';
import { About } from '@/components/public/About';
import { Services } from '@/components/public/Services';
import { WhyChooseUs } from '@/components/public/WhyChooseUs';
import { Process } from '@/components/public/Process';
import { Portfolio } from '@/components/public/Portfolio';
import { MadeForPhone } from '@/components/public/MadeForPhone';
import { Skills } from '@/components/public/Skills';
import { Resume } from '@/components/public/Resume';
import { FaqAccordion } from '@/components/public/FaqAccordion';
import { Contact } from '@/components/public/Contact';
import { Footer } from '@/components/public/Footer';
import { ScrollToTop } from '@/components/public/ScrollToTop';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const { settings } = await getPublicPortfolioData();
    if (!settings) return {};
    return {
      title: settings.siteTitle,
      description: settings.metaDescription,
      keywords: settings.keywords.split(',').map((k) => k.trim()),
      openGraph: {
        title: settings.siteTitle,
        description: settings.metaDescription,
        images: [settings.shareImage],
      },
      twitter: {
        card: 'summary_large_image',
        title: settings.siteTitle,
        description: settings.metaDescription,
        images: [settings.shareImage],
      },
    };
  } catch {
    return {};
  }
}

export default async function HomePage() {
  const { profile, settings, projects, services, skills } = await getPublicPortfolioData();

  const resolvedProfile = profile ?? {
    name: 'Ashenafi Sileshi',
    role: 'Full-Stack Web and Mobile App Developer',
    headline: 'Building the systems businesses run on.',
    heroSentence:
      "I'm Ashenafi Sileshi, a full-stack engineer building ERP platforms, multi-tenant SaaS, and workflow automation that hold up when the edge cases show up.",
    aboutText:
      'Full-stack web and mobile app developer building scalable digital systems.',
    photoUrl: '/images/Ashu.jpg',
    location: 'Addis Ababa / Kombolcha, Ethiopia',
    timezone: 'UTC+3',
    availability: 'Available for new projects',
    publicEmail: 'ashenafisileshi7@gmail.com',
    phone: '+251968277909',
    githubUrl: 'https://github.com/ashnafi1426',
    linkedinUrl: 'https://www.linkedin.com/in/ashenafi-sileshi-3736aa362/',
    telegramUrl: 'https://t.me/ashe1426',
    cvUrl: '/cv/Ashenafi_Sileshi_CV.jpg',
    yearsExperience: '3+',
    systemsShipped: '10+',
    clientSatisfaction: '100%',
  };

  const resolvedSettings = settings ?? {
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

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-zinc-950 dark:text-white">
      <Header
        cvUrl={resolvedProfile.cvUrl}
        phone={resolvedProfile.phone}
        services={services.map((s) => ({ id: s.id, title: s.title }))}
      />
      <main className="flex-1">
        {resolvedSettings.showHero && <Hero profile={resolvedProfile} />}
        {resolvedSettings.showTechStrip && (
          <TechStrip items={skills.map((s) => ({ id: s.id, name: s.name }))} />
        )}
        {resolvedSettings.showAbout && <About profile={resolvedProfile} />}
        {resolvedSettings.showServices && <Services services={services} />}
        <WhyChooseUs
          yearsExperience={resolvedProfile.yearsExperience}
          systemsShipped={resolvedProfile.systemsShipped}
          clientSatisfaction={resolvedProfile.clientSatisfaction}
        />
        {resolvedSettings.showProcess && <Process />}
        {resolvedSettings.showProjects && <Portfolio projects={projects} />}
        <MadeForPhone />
        {resolvedSettings.showSkills && <Skills skills={skills} />}
        {resolvedSettings.showResume && <Resume cvUrl={resolvedProfile.cvUrl} />}
        <FaqAccordion />
        {resolvedSettings.showContact && <Contact profile={resolvedProfile} />}
      </main>
      <Footer
        name={resolvedProfile.name}
        footerText={resolvedSettings.footerText}
        githubUrl={resolvedProfile.githubUrl}
        linkedinUrl={resolvedProfile.linkedinUrl}
        telegramUrl={resolvedProfile.telegramUrl}
      />
      <ScrollToTop />
    </div>
  );
}
