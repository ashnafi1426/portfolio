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
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-canvas"
    >
      <div className="absolute inset-0 hero-grid-bg opacity-75 pointer-events-none" />
      <div className="hero-aurora" aria-hidden="true" />

      <aside
        className="hidden lg:flex social-rail flex-col items-center z-40"
        aria-label="Social links"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-slate-700/60 to-slate-700" />
        {profile.githubUrl && (
          <>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              aria-label="GitHub"
            >
              <i className="bi bi-github text-lg"></i>
            </a>
            <div className="w-px h-5 bg-slate-700/80" />
          </>
        )}
        {profile.linkedinUrl && (
          <>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin text-lg"></i>
            </a>
            <div className="w-px h-5 bg-slate-700/80" />
          </>
        )}
        <a
          href={`mailto:${profile.publicEmail}`}
          className="p-2 text-slate-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
          aria-label="Email"
        >
          <i className="bi bi-envelope text-lg"></i>
        </a>
        <div className="w-px h-16 bg-gradient-to-t from-transparent via-slate-700/60 to-slate-700" />
      </aside>

      <div className="container-site relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-800 bg-[#12193b]/70 backdrop-blur-sm mb-6"
            >
              <span className="status-dot" />
              <span className="font-mono text-xs text-slate-300">
                {profile.availability} &middot; {profile.role}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-bold text-[clamp(2.125rem,6.5vw,4.25rem)] leading-[1.08] tracking-[-0.03em] text-white max-w-[16ch] mb-6"
            >
              {profile.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-[1.0625rem] text-slate-400 leading-relaxed max-w-[46ch] mb-8"
            >
              {profile.heroSentence}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn btn-primary px-5 sm:px-6 py-3 rounded-xl font-semibold text-sm"
              >
                View selected work
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="btn btn-ghost px-5 sm:px-6 py-3 rounded-xl text-sm font-medium"
              >
                Get in touch
              </button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-3 gap-2 sm:gap-6 pt-4 w-full max-w-xl"
            >
              <div className="border-r border-slate-800/80 pr-2 sm:pr-4">
                <dd className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1">
                  {profile.yearsExperience}
                </dd>
                <dt className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-slate-500 leading-tight">
                  YEARS EXPERIENCE
                </dt>
              </div>
              <div className="border-r border-slate-800/80 pr-2 sm:pr-4">
                <dd className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1">
                  {profile.systemsShipped}
                </dd>
                <dt className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-slate-500 leading-tight">
                  SYSTEMS SHIPPED
                </dt>
              </div>
              <div className="pl-1 sm:pl-0">
                <dd className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1">
                  {profile.clientSatisfaction}
                </dd>
                <dt className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-slate-500 leading-tight">
                  CLIENT SATISFACTION
                </dt>
              </div>
            </motion.dl>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="w-[280px] sm:w-[320px] lg:w-[330px] xl:w-[360px]"
            >
              <div className="rounded-3xl overflow-hidden border border-slate-800 bg-[#0d1433] shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#11183b] to-[#0a0f28]">
                  <Image
                    src={profile.photoUrl || '/images/Ashu.jpg'}
                    alt={`${profile.name}, ${profile.role}`}
                    fill
                    priority
                    sizes="(max-width: 768px) 320px, 360px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1433] via-transparent to-transparent opacity-60" />
                </div>
                <div className="px-5 py-3 bg-[#0a0f28]/95 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span>{profile.location}</span>
                  <span className="font-mono text-[11px] text-slate-400">{profile.timezone}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-slate-500">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[var(--accent)] to-transparent" />
      </div>
    </section>
  );
}
