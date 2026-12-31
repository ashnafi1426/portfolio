'use client';

import { motion } from 'framer-motion';

type SkillItem = {
  id: string;
  name: string;
  category: 'FRONTEND' | 'MOBILE' | 'BACKEND' | 'DATABASE' | 'TOOLS';
  badge: string | null;
};

const CATEGORY_META: Array<{
  key: SkillItem['category'];
  title: string;
  icon: string;
  description: string;
}> = [
  {
    key: 'FRONTEND',
    title: 'Frontend',
    icon: 'bi-palette-fill',
    description:
      'Building responsive, accessible, and high-performance interfaces with modern component architectures.',
  },
  {
    key: 'MOBILE',
    title: 'Mobile',
    icon: 'bi-phone-fill',
    description:
      'Cross-platform mobile experiences with smooth navigation and reliable offline/API synchronization.',
  },
  {
    key: 'BACKEND',
    title: 'Backend',
    icon: 'bi-server',
    description:
      'Designing RESTful services, secure authentication workflows, and scalable server-side systems.',
  },
  {
    key: 'DATABASE',
    title: 'Database',
    icon: 'bi-database-fill',
    description:
      'Designing relational schemas, optimizing query performance, and ensuring transactional integrity.',
  },
  {
    key: 'TOOLS',
    title: 'Tools',
    icon: 'bi-tools',
    description:
      'Version control, automated testing, CI/CD pipelines, and cloud deployment tooling.',
  },
];

export function Skills({ skills }: { skills: SkillItem[] }) {
  const groups = CATEGORY_META.map((meta) => ({
    ...meta,
    items: skills.filter((s) => s.category === meta.key),
  })).filter((g) => g.items.length > 0);

  return (
    <section
      id="skills"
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
            <b className="text-white">03</b> &middot; Stack
          </span>
          <h2 className="section-title max-w-2xl">Modern tools for resilient applications.</h2>
          <p className="section-intro">
            A focused toolkit centered around TypeScript, Next.js, Node.js, Laravel, and
            relational data architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {groups.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.08 }}
              className="bg-[#0e1538] rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-sm hover:border-slate-700 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] text-accent border border-slate-800 flex items-center justify-center text-lg">
                  <i className={`bi ${category.icon}`}></i>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{category.title}</h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                {category.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.items.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-2.5 rounded-xl bg-[#0a0f28]/60 border border-slate-800/80 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                      {skill.name}
                    </span>
                    {skill.badge && (
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#131b44] text-slate-400 border border-slate-800 shrink-0">
                        {skill.badge}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
