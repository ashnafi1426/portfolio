'use client';

import { motion } from 'framer-motion';

const engineeringProcess = [
  {
    step: '01',
    title: 'Discover & Scope',
    description:
      'Clarify user workflows, target edge cases, and core business requirements before writing code.',
  },
  {
    step: '02',
    title: 'Plan & Architect',
    description:
      'Structure clean database schemas, API contracts, and component hierarchies for maintainability.',
  },
  {
    step: '03',
    title: 'Build & Integrate',
    description:
      'Implement modular, mobile-first interfaces with validated APIs and secure authentication.',
  },
  {
    step: '04',
    title: 'Test & Launch',
    description:
      'Verify cross-device behavior, run automated checks, and deploy cleanly to production.',
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-16 lg:py-24 border-b border-zinc-200 bg-white text-zinc-900 relative"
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
            <b className="text-zinc-900">04</b> &middot; Work Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.15] max-w-2xl">
            How every project goes from idea to launch.
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-11 left-8 right-8 h-0.5 bg-zinc-200"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
            {engineeringProcess.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-zinc-50 rounded-2xl p-6 border border-zinc-200 flex flex-col gap-3 relative hover:border-accent transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-accent text-white font-mono text-sm font-bold flex items-center justify-center shadow-sm">
                  {step.step}
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-950">{step.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
