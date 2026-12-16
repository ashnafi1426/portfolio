import { motion, useReducedMotion } from 'framer-motion';
import { personalData } from '../../data/portfolioData';

const ROLE_LINE =
  'Social Media Manager • Content Strategist • Full-Stack Developer • Mobile App Developer';

const FLOATING_BADGES = [
  {
    icon: 'bi-instagram',
    position: '-top-3 -left-3 sm:-left-4',
    styleClass: 'bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white',
    delay: 0,
  },
  {
    icon: 'bi-tiktok',
    position: 'top-8 -right-3 sm:-right-4',
    styleClass: 'bg-[#0b1022] border border-slate-700 text-white',
    delay: 0.4,
  },
  {
    icon: 'bi-linkedin',
    position: 'bottom-10 -left-3 sm:-left-4',
    styleClass: 'bg-[#0a66c2] text-white',
    delay: 0.8,
  },
];

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const nameParts = personalData.name.split(' ');
  const firstName = nameParts[0] || personalData.name;
  const lastName = nameParts.slice(1).join(' ');
  const marketingKpis = personalData.stats.slice(0, 3);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-canvas">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-slate-700/80 bg-[#12193b]/80 backdrop-blur-sm shadow-sm mb-6"
            >
              <span className="status-dot" />
              <span className="font-sans text-xs font-medium text-slate-200">
                {personalData.availabilityBadge}
              </span>
            </motion.div>

            {/* Name: Bold First + Lighter Last */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-display text-[clamp(2.4rem,6vw,4.35rem)] leading-[1.05] tracking-[-0.03em] text-white mb-4"
            >
              <span className="font-extrabold">{firstName}</span>{' '}
              <span className="font-normal text-slate-200">{lastName}</span>
            </motion.h1>

            {/* Multi-Role Line in Marketing Coral */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="font-sans text-sm sm:text-base font-semibold text-marketing leading-relaxed max-w-[54ch] mb-4"
            >
              {ROLE_LINE}
            </motion.p>

            {/* One-Line Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[50ch] mb-8"
            >
              {personalData.headline}
            </motion.p>

            {/* Row of 3 Marketing KPI Cards with Left Icons */}
            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full max-w-2xl mb-8"
            >
              {marketingKpis.map((stat) => {
                const isTodo = String(stat.value || '').startsWith('TODO_');
                return (
                  <div
                    key={stat.label}
                    className="px-4 py-3.5 rounded-2xl bg-[#0e1538]/95 border border-slate-800 shadow-sm flex items-center gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[var(--accent-marketing)]/10 border border-[var(--accent-marketing)]/25 flex items-center justify-center text-marketing shrink-0">
                      <i className={`bi ${stat.icon || 'bi-graph-up'} text-base`} aria-hidden="true"></i>
                    </div>
                    <div className="min-w-0">
                      <dd
                        className={
                          isTodo
                            ? 'font-mono text-[11px] font-semibold text-marketing break-all leading-tight'
                            : 'font-display text-lg sm:text-xl font-bold text-white truncate'
                        }
                        title={stat.value}
                      >
                        {stat.value}
                      </dd>
                      <dt className="text-[11px] font-sans text-slate-400 truncate mt-0.5">
                        {stat.label}
                      </dt>
                    </div>
                  </div>
                );
              })}
            </motion.dl>

            {/* CTAs: Primary, Secondary, Tertiary */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <button
                onClick={() => scrollTo('case-studies')}
                className="btn btn-marketing px-6 py-3 rounded-xl font-semibold text-sm"
              >
                <span>View Case Studies</span>
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="btn btn-ghost px-6 py-3 rounded-xl text-sm font-medium border border-slate-700/80"
              >
                Hire Me for Social Media
              </button>

              <button
                onClick={() => scrollTo('projects')}
                className="text-sm font-medium text-accent border-b border-[var(--accent)]/60 hover:border-[var(--accent)] pb-0.5 transition-colors inline-flex items-center gap-1.5 ml-1"
              >
                <span>See My Dev Work</span>
                <i className="bi bi-arrow-right text-xs" aria-hidden="true"></i>
              </button>
            </motion.div>
          </div>

          {/* Hero Right Column: Clean Portrait Frame + Floating Platform Badges */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="relative w-[280px] sm:w-[320px] lg:w-[340px] xl:w-[370px]"
            >
              {/* Floating Social App Badges */}
              {FLOATING_BADGES.map((badge) => (
                <motion.div
                  key={badge.icon}
                  aria-hidden="true"
                  animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 3.2, delay: badge.delay, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className={`absolute ${badge.position} z-20 w-12 h-12 rounded-2xl shadow-xl flex items-center justify-center ${badge.styleClass}`}
                >
                  <i className={`bi ${badge.icon} text-xl`}></i>
                </motion.div>
              ))}

              <div className="rounded-3xl overflow-hidden border border-slate-800 bg-[#0d1433] shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personalData.photo}
                    alt={personalData.photoAlt}
                    width={370}
                    height={462}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
