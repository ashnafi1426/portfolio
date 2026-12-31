'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Zap } from 'lucide-react';

type WhyChooseUsProps = {
  yearsExperience: string;
  systemsShipped: string;
  clientSatisfaction: string;
};

const REASONS = [
  {
    icon: Layers,
    title: 'End-to-End Architecture',
    description:
      'Clean relational schemas, type-safe APIs, and responsive interfaces built together so nothing breaks between frontend and backend.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Data Integrity',
    description:
      'Role-based access control, server-side Zod validation, strict tenant isolation, and encrypted authentication baked in from day one.',
  },
  {
    icon: Zap,
    title: 'Production-Ready Execution',
    description:
      'Fast, accessible web and mobile applications engineered to stay reliable under real operational workloads and edge cases.',
  },
];

export function WhyChooseUs({
  yearsExperience,
  systemsShipped,
  clientSatisfaction,
}: WhyChooseUsProps) {
  return (
    <section
      id="why-us"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-[#0d0d10] relative"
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
            <b className="text-zinc-950 dark:text-white">03</b> &middot; Why Work With Me
          </span>
          <h2 className="section-title max-w-2xl">
            Engineered for clarity, speed, and long-term reliability.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] p-6 hover:border-accent transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#00a24b]/10 text-accent border border-[#00a24b]/25 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] p-6">
          <div className="text-center sm:border-r border-zinc-200 dark:border-zinc-800 py-2">
            <div className="font-display text-3xl sm:text-4xl font-bold text-accent">
              {yearsExperience}
            </div>
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Years Experience
            </div>
          </div>
          <div className="text-center sm:border-r border-zinc-200 dark:border-zinc-800 py-2">
            <div className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white">
              {systemsShipped}
            </div>
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Systems Shipped
            </div>
          </div>
          <div className="text-center py-2">
            <div className="font-display text-3xl sm:text-4xl font-bold text-accent">
              {clientSatisfaction}
            </div>
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mt-1">
              Client Satisfaction
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
