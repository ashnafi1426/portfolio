import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useRole } from '../../context/RoleContext';
import { skillsByCategory, skillsSection } from '../../data/portfolioData';

const LEVEL_SCORE = {
  primary: 5,
  expert: 5,
  advanced: 4,
  intermediate: 3,
  learning: 2,
};

const ROLE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'smm', label: 'Marketing' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'mobile', label: 'Mobile' },
];

const LevelDots = ({ level, isMarketing }) => {
  const score = LEVEL_SCORE[String(level || '').toLowerCase()] || 3;
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`Proficiency: ${level || 'Intermediate'}`}
      title={level}
    >
      {[1, 2, 3, 4, 5].map((dot) => (
        <span
          key={dot}
          className={`w-1.5 h-1.5 rounded-full ${
            dot <= score
              ? isMarketing
                ? 'bg-[var(--accent-marketing)]'
                : 'bg-[var(--accent)]'
              : 'bg-slate-700'
          }`}
        />
      ))}
    </div>
  );
};

const Skills = () => {
  const { activeRole } = useRole();
  const [selectedRole, setSelectedRole] = useState(activeRole);

  useEffect(() => {
    setSelectedRole(activeRole);
  }, [activeRole]);

  const filteredCategories = useMemo(() => {
    if (selectedRole === 'all') return skillsByCategory;
    return skillsByCategory.filter((cat) => cat.role === selectedRole);
  }, [selectedRole]);

  return (
    <section id="skills" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className={`section-label ${selectedRole === 'smm' ? 'text-marketing' : ''}`}>
            <b className="text-white">{skillsSection.number}</b> &middot; {skillsSection.label}
          </span>
          <h2 className="section-title max-w-2xl">
            {skillsSection.heading}
          </h2>
          <p className="section-intro">
            {skillsSection.intro}
          </p>
        </motion.div>

        {/* Role Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter skills by role">
          {ROLE_FILTERS.map((filter) => {
            const isActive = selectedRole === filter.id;
            const isMkt = filter.id === 'smm';
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedRole(filter.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors border ${
                  isActive
                    ? isMkt
                      ? 'bg-[var(--accent-marketing)] text-white border-[var(--accent-marketing)]'
                      : 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)] font-semibold'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white border-slate-800'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.06 }}
              className={`bg-[#0e1538] rounded-2xl p-6 sm:p-8 border shadow-sm hover:border-slate-700 transition-all duration-300 ${
                category.isMarketing
                  ? 'border-[var(--accent-marketing)]/35'
                  : 'border-slate-800'
              }`}
            >
              {/* Category Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl bg-white/[0.04] border border-slate-800 flex items-center justify-center text-lg shrink-0 ${
                      category.isMarketing ? 'text-marketing' : 'text-accent'
                    }`}
                  >
                    <i className={`bi ${category.icon}`} aria-hidden="true"></i>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>
                {category.badgeLabel && (
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md border shrink-0 ${
                      category.isMarketing
                        ? 'text-marketing border-[var(--accent-marketing)]/30 bg-[var(--accent-marketing)]/10'
                        : 'text-slate-400 border-slate-800 bg-white/[0.03]'
                    }`}
                  >
                    {category.badgeLabel}
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                {category.description}
              </p>

              {/* Skills List with Level Dots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-2.5 rounded-xl bg-[#0a0f28]/60 border border-slate-800/80 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-medium text-slate-200 truncate block">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {skill.badge}
                      </span>
                    </div>
                    <LevelDots level={skill.level} isMarketing={category.isMarketing} />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
