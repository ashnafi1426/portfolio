'use client';

import { motion } from 'framer-motion';

type ServiceItem = {
  id: string;
  title: string;
  shortDescription: string;
  clientGets: string[];
  tools: string[];
  icon: string;
};

export function Services({ services }: { services: ServiceItem[] }) {
  if (services.length === 0) return null;

  return (
    <section
      id="services"
      className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="section-label">
            <b className="text-white">Services</b> &middot; What I Offer
          </span>
          <h2 className="section-title max-w-2xl">Software capabilities tailored for growth.</h2>
          <p className="section-intro">
            Professional engineering services for startups, businesses, and engineering teams
            needing robust web and mobile execution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0e1538] rounded-2xl p-7 border border-slate-800 shadow-sm hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] text-accent border border-slate-800 flex items-center justify-center text-lg mb-4">
                  <i
                    className={`bi ${
                      service.icon === 'smartphone'
                        ? 'bi-phone'
                        : service.icon === 'server'
                          ? 'bi-server'
                          : 'bi-layers-fill'
                    }`}
                  ></i>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              <div className="space-y-4">
                <div className="pt-4 border-t border-slate-800">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 block mb-2 font-semibold">
                    What You Get
                  </span>
                  <div className="space-y-1.5">
                    {service.clientGets.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="text-accent font-bold">&bull;</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {service.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.tools.map((tool) => (
                      <span key={tool} className="tag text-[11px]">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
