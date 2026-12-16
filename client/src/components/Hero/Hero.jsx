import { motion, useReducedMotion } from 'framer-motion';
import { personalData } from '../../data/portfolioData';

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
    <section id="home" className="relative min-h-[88vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
            >
              <span className="status-dot" />
              <span className="font-sans text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {personalData.availabilityBadge}
              </span>
            </motion.div>

            {/* Name: Bold First + Lighter Last */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.06] tracking-[-0.03em] text-white mb-3"
            >
              <span className="font-extrabold">{firstName}</span>{' '}
              <span className="font-light text-slate-200">{lastName}</span>
            </motion.h1>

            {/* Role Line in Marketing Coral */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="font-display text-base sm:text-lg font-semibold text-marketing mb-4"
            >
              Social Media Manager &amp; Full-Stack Developer
            </motion.p>

            {/* Short Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-[44ch] mb-8"
            >
              {personalData.headline}
            </motion.p>

            {/* 2 Clean CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3.5 mb-12"
            >
              <button
                onClick={() => scrollTo('case-studies')}
                className="btn btn-marketing px-6 py-3 rounded-lg font-semibold text-sm"
              >
                <span>View My Work</span>
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="btn btn-ghost px-6 py-3 rounded-lg text-sm font-medium"
              >
                Contact Me
              </button>
            </motion.div>

            {/* Clean 3-Stat Row with Vertical Dividers */}
            <motion.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg pt-2"
            >
              {marketingKpis.map((stat, idx) => {
                const isTodo = String(stat.value || '').startsWith('TODO_');
                return (
                  <div
                    key={stat.label}
                    className={
                      idx < marketingKpis.length - 1
                        ? 'border-r border-slate-800/80 pr-4 sm:pr-6'
                        : ''
                    }
                  >
                    <dd
                      className={
                        isTodo
                          ? 'font-mono text-xs font-semibold text-marketing break-all leading-tight mb-1'
                          : 'font-display text-2xl sm:text-3xl font-bold text-white mb-0.5'
                      }
                      title={stat.value}
                    >
                      {stat.value}
                    </dd>
                    <dt className="text-xs font-sans text-slate-400">
                      {stat.label}
                    </dt>
                  </div>
                );
              })}
            </motion.dl>
          </div>

          {/* Hero Right Column: Clean Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-[280px] sm:w-[320px] lg:w-[350px]"
            >
              <div className="rounded-2xl overflow-hidden border border-slate-800/80 bg-[#0d1433] shadow-xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={personalData.photo}
                    alt={personalData.photoAlt}
                    width={350}
                    height={438}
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
