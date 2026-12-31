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
      className="py-16 lg:py-24 border-b border-zinc-200 bg-zinc-50 text-zinc-900 relative"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-label">
            <b className="text-zinc-900">02</b> &middot; Services
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.15] max-w-2xl">
            Software capabilities tailored for growth.
          </h2>
          <p className="text-base sm:text-lg text-zinc-600 mt-4 max-w-2xl leading-relaxed">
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
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-2xl p-7 border border-zinc-200 shadow-sm hover:border-accent hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#00a24b]/10 text-accent border border-[#00a24b]/25 flex items-center justify-center text-lg mb-4">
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

                <h3 className="font-display text-xl font-bold text-zinc-950 mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              <div className="space-y-4">
                <div className="pt-4 border-t border-zinc-200">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block mb-2 font-semibold">
                    What You Get
                  </span>
                  <div className="space-y-1.5">
                    {service.clientGets.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-zinc-700">
                        <span className="text-accent font-bold">&bull;</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {service.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.tools.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-zinc-100 text-zinc-800 border border-zinc-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-accent hover:underline"
                  >
                    <span>Start a project</span>
                    <span>&rarr;</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
