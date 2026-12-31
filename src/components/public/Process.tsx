'use client';

import { motion } from 'framer-motion';

const engineeringProcess = [
  {
    step: '01',
    title: 'Free Call & Discovery',
    description:
      'Clarify your business goals, target audience, software requirements, and growth priorities.',
  },
  {
    step: '02',
    title: 'Plan & Content Calendar',
    description:
      'Design system architecture, API contracts, or a structured content & ad campaign calendar.',
  },
  {
    step: '03',
    title: 'Build, Film & Launch',
    description:
      'Develop your web/mobile product or shoot 9:16 vertical videos and launch targeted ad campaigns.',
  },
  {
    step: '04',
    title: 'Monthly Report & Optimize',
    description:
      'Track performance, review analytics and conversions, and continuously optimize results.',
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090b] text-zinc-900 dark:text-white relative"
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
            <b className="text-zinc-900 dark:text-white">04</b> &middot; Work Process
          </span>
          <h2 className="section-title max-w-2xl">
            How every project goes from idea to launch.
          </h2>
        </motion.div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-11 left-8 right-8 h-0.5 bg-zinc-200 dark:bg-zinc-800"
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
                className="bg-zinc-50 dark:bg-[#111113] rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 flex flex-col gap-3 relative hover:border-accent transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-accent text-white font-mono text-sm font-bold flex items-center justify-center shadow-sm">
                  {step.step}
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
