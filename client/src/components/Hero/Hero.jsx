import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { personalData } from '../../data/portfolioData';

const CYCLING_ROLES = [
  'Social Media Manager',
  'Content Strategist',
  'Full-Stack Developer',
  'Mobile App Developer',
];

const FLOATING_PLATFORM_ICONS = [
  { icon: 'bi-instagram', position: '-top-3 -left-3', color: 'text-marketing' },
  { icon: 'bi-tiktok', position: 'top-8 -right-3', color: 'text-white' },
  { icon: 'bi-linkedin', position: 'bottom-20 -left-3', color: 'text-accent' },
  { icon: 'bi-telegram', position: '-bottom-2 -right-3', color: 'text-accent' },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const marketingKpis = personalData.stats.slice(0, 3);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-canvas">
      {/* Background Subtle Grid & Ambient Aurora */}
      <div className="absolute inset-0 hero-grid-bg opacity-75 pointer-events-none" />
      <div className="hero-aurora" aria-hidden="true" />

      {/* Floating Vertical Social Rail (Desktop) */}
      <aside
        className="hidden lg:flex social-rail flex-col items-center z-40"
        aria-label="Social links"
      >
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-slate-700/60 to-slate-700" />
        <a
          href={personalData.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-slate-400 hover:text-marketing hover:-translate-y-0.5 transition-all duration-200 rounded-md"
          aria-label="LinkedIn"
        >
          <i className="bi bi-linkedin text-base" aria-hidden="true"></i>
        </a>
        <div className="w-px h-5 bg-slate-700/80" />
        <a
          href={personalData.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-slate-400 hover:text-marketing hover:-translate-y-0.5 transition-all duration-200 rounded-md"
          aria-label="Telegram"
        >
          <i className="bi bi-telegram text-base" aria-hidden="true"></i>
        </a>
        <div className="w-px h-5 bg-slate-700/80" />
        <a
          href={personalData.github}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-slate-400 hover:text-accent hover:-translate-y-0.5 transition-all duration-200 rounded-md"
          aria-label="GitHub"
        >
          <i className="bi bi-github text-base" aria-hidden="true"></i>
        </a>
        <div className="w-px h-5 bg-slate-700/80" />
        <a
          href={`mailto:${personalData.email}`}
          className="p-2 text-slate-400 hover:text-marketing hover:-translate-y-0.5 transition-all duration-200 rounded-md"
          aria-label="Email"
        >
          <i className="bi bi-envelope text-base" aria-hidden="true"></i>
        </a>
        <div className="w-px h-16 bg-gradient-to-t from-transparent via-slate-700/60 to-slate-700" />
      </aside>

      <div className="container-site relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--accent-marketing)]/35 bg-[#12193b]/70 backdrop-blur-sm mb-5"
            >
              <span className="status-dot" />
              <span className="font-mono text-xs text-slate-200">
                {personalData.availabilityBadge}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-display font-bold text-[clamp(2.25rem,6vw,4.1rem)] leading-[1.06] tracking-[-0.03em] text-white mb-4"
            >
              {personalData.name}
            </motion.h1>

            {/* Animated Role Line */}
            <div className="min-h-[2rem] flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-marketing)] shrink-0" aria-hidden="true" />
              {shouldReduceMotion ? (
                <p className="font-mono text-xs sm:text-sm text-marketing font-semibold">
                  {CYCLING_ROLES.join(' • ')}
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs sm:text-sm">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={CYCLING_ROLES[roleIndex]}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="text-marketing font-semibold"
                    >
                      {CYCLING_ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-slate-500 hidden sm:inline">
                    &bull; Social Media Manager &bull; Content Strategist &bull; Full-Stack &bull; Mobile
                  </span>
                </div>
              )}
            </div>

            {/* One-Line Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[50ch] mb-8"
            >
              {personalData.headline}
            </motion.p>

            {/* Row of 3 Marketing KPI Chips */}
            <motion.dl
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="grid grid-cols-1 xs:grid-cols-3 gap-3 w-full max-w-xl mb-8"
            >
              {marketingKpis.map((stat) => (
                <div
                  key={stat.label}
                  className="px-4 py-3 rounded-xl bg-[#0e1538]/90 border border-[var(--accent-marketing)]/30"
                >
                  <dd
                    className="font-display text-lg sm:text-xl font-bold text-marketing truncate"
                    title={stat.value}
                  >
                    {stat.value}
                  </dd>
                  <dt className="text-[10px] font-mono tracking-wider uppercase text-slate-400 mt-0.5">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </motion.dl>

            {/* CTAs: Primary, Secondary, Tertiary */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <button
                onClick={() => scrollTo('case-studies')}
                className="btn btn-marketing px-5 sm:px-6 py-3 rounded-xl font-semibold text-sm"
              >
                View Case Studies
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="btn btn-ghost px-5 sm:px-6 py-3 rounded-xl text-sm font-medium"
              >
                Hire Me for Social Media
              </button>

              <button
                onClick={() => scrollTo('projects')}
                className="text-xs sm:text-sm font-mono text-accent hover:underline underline-offset-4 px-2 py-2"
              >
                See My Dev Work &rarr;
              </button>
            </motion.div>
          </div>

          {/* Hero Right Column: Profile Image + Floating Platform Icons */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-[280px] sm:w-[320px] lg:w-[330px] xl:w-[360px]"
            >
              {/* Decorative Floating Platform Icons */}
              {FLOATING_PLATFORM_ICONS.map((item, idx) => (
                <motion.div
                  key={item.icon}
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className={`absolute ${item.position} z-20 w-10 h-10 rounded-xl bg-[#0e1538]/95 border border-slate-700/80 shadow-lg flex items-center justify-center ${item.color}`}
                >
                  <i className={`bi ${item.icon} text-base`}></i>
                </motion.div>
              ))}

              <div className="rounded-3xl overflow-hidden border border-slate-800 bg-[#0d1433] shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#11183b] to-[#0a0f28]">
                  <img
                    src={personalData.photo}
                    alt={personalData.photoAlt}
                    width={360}
                    height={450}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1433] via-transparent to-transparent opacity-60" />
                </div>

                {/* Bottom Metadata Bar */}
                <div className="px-5 py-3 bg-[#0a0f28]/95 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span>{personalData.shortLocation}</span>
                  <span className="font-mono text-[11px] text-slate-400">{personalData.timezone}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 pointer-events-none" aria-hidden="true">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-slate-500">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[var(--accent-marketing)] to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
