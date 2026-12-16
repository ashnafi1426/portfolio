import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  devServices,
  servicesSection,
  smmPackages,
  smmServices,
} from '../../data/portfolioData';

const Services = () => {
  const [isDevExpanded, setIsDevExpanded] = useState(false);
  const [useContactForQuote, setUseContactForQuote] = useState(false);

  return (
    <section id="services" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <span className="section-label text-marketing">
            <b className="text-white">{servicesSection.number}</b> &middot; {servicesSection.label}
          </span>
          <h2 className="section-title max-w-2xl">
            {servicesSection.heading}
          </h2>
          <p className="section-intro">
            {servicesSection.intro}
          </p>
        </motion.div>

        {/* Primary: Social Media & Digital Marketing Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-14">
          {smmServices.map((service, idx) => (
            <motion.article
              key={service.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="bg-[#0e1538] rounded-2xl p-7 border border-[var(--accent-marketing)]/35 shadow-sm hover:border-[var(--accent-marketing)]/70 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-slate-800 flex items-center justify-center text-xl text-marketing">
                    <i className={`bi ${idx === 0 ? 'bi-megaphone-fill' : 'bi-graph-up-arrow'}`} aria-hidden="true"></i>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border text-marketing border-[var(--accent-marketing)]/30 bg-[var(--accent-marketing)]/10">
                    Primary Service
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-2">
                  {service.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                  {service.description}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-slate-800 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block mb-2 font-semibold">
                    Core Deliverables
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <span className="text-marketing font-bold">&bull;</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {service.idealFor && (
                  <p className="text-xs text-slate-400 bg-[#0a0f28]/70 border border-slate-800/80 rounded-xl p-3">
                    <span className="font-mono text-marketing font-semibold">Ideal for:</span>{' '}
                    {service.idealFor}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pricing / Packages Row (Starter / Growth / Full Management) */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold">
                Social Media Packages
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                Flexible retainers tailored to your stage.
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setUseContactForQuote((prev) => !prev)}
              aria-pressed={useContactForQuote}
              className="px-3.5 py-2 rounded-xl text-xs font-mono border border-slate-800 bg-[#0e1538] text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
            >
              {useContactForQuote ? 'Showing: Contact for quote' : 'Switch to: Contact for quote'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {smmPackages.map((pkg) => {
              const priceDisplay =
                useContactForQuote || pkg.showContactForQuote
                  ? 'Contact for quote'
                  : pkg.price;

              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-6 border flex flex-col justify-between bg-[#0e1538] ${
                    pkg.isPopular
                      ? 'border-[var(--accent-marketing)] shadow-lg shadow-[var(--accent-marketing-alpha)]'
                      : 'border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h4 className="font-display text-lg font-bold text-white">
                        {pkg.name}
                      </h4>
                      {pkg.isPopular && (
                        <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--accent-marketing)] text-white font-semibold">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mb-4">{pkg.tagline}</p>

                    <div className="font-display text-2xl font-bold text-marketing mb-5 pb-4 border-b border-slate-800">
                      {priceDisplay}
                    </div>

                    <ul className="space-y-2 mb-6">
                      {pkg.deliverables.map((del, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="text-marketing font-bold">&bull;</span>
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400 mb-4">{pkg.idealFor}</p>
                    <a
                      href="#contact"
                      className={`btn w-full text-xs py-2.5 ${
                        pkg.isPopular ? 'btn-marketing' : 'btn-ghost'
                      }`}
                    >
                      Inquire about {pkg.name}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Collapsed Development Services Group */}
        <div className="rounded-2xl border border-slate-800 bg-[#0e1538]/70 overflow-hidden">
          <button
            type="button"
            onClick={() => setIsDevExpanded((prev) => !prev)}
            aria-expanded={isDevExpanded}
            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-slate-800 text-accent flex items-center justify-center">
                <i className="bi bi-code-slash" aria-hidden="true"></i>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Development Services
                </h3>
                <p className="text-xs text-slate-400">
                  Full-Stack Web Apps, RESTful APIs &amp; Mobile App Development ({devServices.length} capabilities)
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 font-mono text-xs text-accent shrink-0">
              <span>{isDevExpanded ? 'Hide' : 'Expand'}</span>
              <i
                className={`bi ${isDevExpanded ? 'bi-chevron-up' : 'bi-chevron-down'}`}
                aria-hidden="true"
              ></i>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {isDevExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-slate-800"
              >
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                  {devServices.map((service) => (
                    <div
                      key={service.title}
                      className="p-5 rounded-xl bg-[#0a0f28]/80 border border-slate-800 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <i className={`bi ${service.icon} text-accent text-lg`} aria-hidden="true"></i>
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.04] border border-slate-800 text-slate-400">
                            {service.badge}
                          </span>
                        </div>
                        <h4 className="font-display text-base font-bold text-white mb-2">
                          {service.title}
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed mb-4">
                          {service.description}
                        </p>
                      </div>

                      <ul className="space-y-1.5 pt-3 border-t border-slate-800">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                            <span className="text-accent font-bold">&bull;</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Services;
