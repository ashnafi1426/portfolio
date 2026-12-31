'use client';

import { motion } from 'framer-motion';

const engineeringProcess = [
  {
    step: '01',
    title: 'Understand & Discover',
    description:
      'Clarify user workflows, target edge cases, and core business requirements before writing a single line of code.',
    points: [
      'Deconstruct system requirements',
      'Map user journeys and edge cases',
      'Define measurable delivery milestones',
    ],
  },
  {
    step: '02',
    title: 'Plan & Architect',
    description:
      'Structure clean database models, API contracts, and component hierarchies for resilience and maintainability.',
    points: [
      'Relational schema & migration design',
      'RESTful endpoint specification',
      'Component hierarchy & state boundaries',
    ],
  },
  {
    step: '03',
    title: 'Build & Integrate',
    description:
      'Implement clean, modular code with responsive layouts, secure authentication, and optimized queries.',
    points: [
      'Accessible, mobile-first frontend',
      'Type-safe, validated API routes',
      'Third-party integrations & payment gateways',
    ],
  },
  {
    step: '04',
    title: 'Validate & Deploy',
    description:
      'Audit performance, verify cross-browser responsiveness, and launch with continuous deployment workflows.',
    points: [
      'End-to-end workflow verification',
      'Lighthouse performance optimization',
      'Production CI/CD deployment',
    ],
  },
];

export function Process() {
  return (
    <section
      id="process"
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
            <b className="text-white">04</b> &middot; Process
          </span>
          <h2 className="section-title max-w-2xl">How I approach software problems.</h2>
          <p className="section-intro">
            A structured development discipline that turns ambitious product concepts into
            predictable, stable releases.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {engineeringProcess.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0e1538] rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="font-mono text-3xl font-bold text-accent mb-4 opacity-90">
                  {step.step}
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>
              <ul className="space-y-2 pt-4 border-t border-slate-800/80">
                {step.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className="text-accent font-bold">&bull;</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
