import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { smmCaseStudies } from '../../data/portfolioData';
import CaseStudyCard from './CaseStudyCard';
import CaseStudyModal from './CaseStudyModal';
import ContentShowcase from './ContentShowcase';

function isMissing(val) {
  return !val || String(val).trim().startsWith('TODO_');
}

const CaseStudies = () => {
  const [platformFilter, setPlatformFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [selectedStudy, setSelectedStudy] = useState(null);

  const platforms = useMemo(() => {
    const set = new Set();
    smmCaseStudies.forEach((study) => {
      study.platforms.forEach((p) => {
        if (!isMissing(p)) set.add(p);
      });
    });
    return ['all', ...Array.from(set)];
  }, []);

  const industries = useMemo(() => {
    const set = new Set();
    smmCaseStudies.forEach((study) => {
      if (!isMissing(study.industry)) set.add(study.industry);
    });
    return ['all', ...Array.from(set)];
  }, []);

  const filteredStudies = useMemo(() => {
    return smmCaseStudies.filter((study) => {
      const matchesPlatform =
        platformFilter === 'all' || study.platforms.includes(platformFilter);
      const matchesIndustry =
        industryFilter === 'all' || study.industry === industryFilter;
      return matchesPlatform && matchesIndustry;
    });
  }, [platformFilter, industryFilter]);

  return (
    <section id="case-studies" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="section-label text-marketing">
            <b className="text-white">SMM</b> &middot; Case Studies
          </span>
          <h2 className="section-title max-w-2xl">
            Social media campaigns &amp; brand growth.
          </h2>
          <p className="section-intro">
            Audience strategy, content systems, and measurable platform growth for real brands.
          </p>
        </motion.div>

        {/* Platform & Industry Filter Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by platform">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mr-1">
              Platform:
            </span>
            {platforms.map((platform) => {
              const isActive = platformFilter === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setPlatformFilter(platform)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                    isActive
                      ? 'bg-[var(--accent-marketing)] text-white border-[var(--accent-marketing)]'
                      : 'bg-white/[0.04] text-slate-400 hover:text-white border-slate-800'
                  }`}
                >
                  {platform === 'all' ? 'All Platforms' : platform}
                </button>
              );
            })}
          </div>

          {industries.length > 1 && (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by industry">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mr-1">
                Industry:
              </span>
              {industries.map((industry) => {
                const isActive = industryFilter === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => setIndustryFilter(industry)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-text)] border-[var(--accent)] font-semibold'
                        : 'bg-white/[0.04] text-slate-400 hover:text-white border-slate-800'
                    }`}
                  >
                    {industry === 'all' ? 'All Industries' : industry}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Case Studies Grid */}
        {filteredStudies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredStudies.map((study, idx) => (
              <CaseStudyCard
                key={study.id}
                study={study}
                index={idx}
                onSelect={setSelectedStudy}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#0e1538] border border-slate-800 text-center">
            <p className="text-sm text-slate-400 font-mono">
              No case studies match the selected filters yet.
            </p>
          </div>
        )}

        {/* Content Showcase Strip */}
        <ContentShowcase />
      </div>

      {/* Detail Modal */}
      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </section>
  );
};

export default CaseStudies;
