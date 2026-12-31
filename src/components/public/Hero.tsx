'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

type HeroProps = {
  profile: {
    name: string;
    role: string;
    headline: string;
    heroSentence: string;
    photoUrl: string;
    location: string;
    timezone: string;
    availability: string;
    publicEmail: string;
    githubUrl: string | null;
    linkedinUrl: string | null;
    yearsExperience: string;
    systemsShipped: string;
    clientSatisfaction: string;
  };
};

export function Hero({ profile }: HeroProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -68;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex items-center pt-12 pb-14 lg:pt-16 lg:pb-20 overflow-hidden bg-white dark:bg-[#09090b] text-zinc-950 dark:text-white border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="absolute inset-0 hero-grid-bg opacity-75 pointer-events-none" />
      <div className="hero-aurora" aria-hidden="true" />

      <aside
        className="hidden lg:flex social-rail flex-col items-center z-40"
        aria-label="Social links"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-zinc-300 dark:via-zinc-700/60 to-zinc-300 dark:to-zinc-700" />
        {profile.githubUrl && (
          <>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              aria-label="GitHub"
            >
              <i className="bi bi-github text-lg"></i>
            </a>
            <div className="w-px h-5 bg-zinc-300 dark:bg-zinc-700/80" />
          </>
        )}
        {profile.linkedinUrl && (
          <>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin text-lg"></i>
            </a>
            <div className="w-px h-5 bg-zinc-300 dark:bg-zinc-700/80" />
          </>
        )}
        <a
          href={`mailto:${profile.publicEmail}`}
          className="p-2 text-zinc-500 dark:text-zinc-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Email"
        >
          <i className="bi bi-envelope text-lg"></i>
        </a>
        <div className="w-px h-16 bg-gradient-to-t from-transparent via-zinc-300 dark:via-zinc-700/60 to-zinc-300 dark:to-zinc-700" />
      </aside>

      <div className="container-site relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#141417]/80 backdrop-blur-sm mb-6"
            >
              <span className="status-dot" />
              <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                {profile.availability} &middot; {profile.role}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-display font-bold text-[clamp(2.125rem,6vw,4.1rem)] leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white max-w-[16ch] mb-5"
            >
              {profile.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="text-base sm:text-[1.0625rem] text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-[46ch] mb-7"
            >
              {profile.heroSentence}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10"
            >
              <button
                onClick={() => scrollTo('contact')}
                className="btn btn-primary px-6 py-3 rounded-xl font-semibold text-sm"
              >
                Contact Us
              </button>
              <button
                onClick={() => scrollTo('projects')}
                className="btn btn-ghost px-6 py-3 rounded-xl text-sm font-medium"
              >
                View Our Work
              </button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32 }}
              className="grid grid-cols-3 gap-2 sm:gap-6 pt-4 w-full max-w-xl"
            >
              <div className="border-r border-zinc-200 dark:border-zinc-800/80 pr-2 sm:pr-4">
                <dd className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white mb-1">
                  {profile.yearsExperience}
                </dd>
                <dt className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-zinc-500 leading-tight">
                  YEARS EXPERIENCE
                </dt>
              </div>
              <div className="border-r border-zinc-200 dark:border-zinc-800/80 pr-2 sm:pr-4">
                <dd className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white mb-1">
                  {profile.systemsShipped}
                </dd>
                <dt className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-zinc-500 leading-tight">
                  SYSTEMS SHIPPED
                </dt>
              </div>
              <div className="pl-1 sm:pl-0">
                <dd className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-accent mb-1">
                  {profile.clientSatisfaction}
                </dd>
                <dt className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-zinc-500 leading-tight">
                  CLIENT SATISFACTION
                </dt>
              </div>
            </motion.dl>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-[280px] sm:w-[320px] lg:w-[330px] xl:w-[360px]"
            >
              <div className="rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141417] shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                  <Image
                    src={profile.photoUrl || '/images/Ashu.jpg'}
                    alt={`${profile.name}, ${profile.role}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-5 py-3 bg-zinc-50 dark:bg-[#0d0d10]/95 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                  <span>{profile.location}</span>
                  <span className="font-mono text-[11px] text-accent font-semibold">
                    {profile.timezone}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
