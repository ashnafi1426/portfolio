import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredProjects, portfolioSection } from '../../data/portfolioData';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredProjects = featuredProjects.filter((project) => {
    if (filter === 'all') return true;
    return project.roleGroup === filter;
  });

  return (
    <section id="projects" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-label">
            <b className="text-white">{portfolioSection.number}</b> &middot; {portfolioSection.label}
          </span>
          <h2 className="section-title max-w-2xl">
            {portfolioSection.heading}
          </h2>
          <p className="section-intro">
            {portfolioSection.intro}
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-16" role="tablist" aria-label="Filter work by discipline">
          {portfolioSection.categories.map((cat) => {
            const isActive = filter === cat.id;
            const isMarketingTab = cat.id === 'marketing' || cat.id === 'all';
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? isMarketingTab
                      ? 'btn-marketing shadow-md'
                      : 'btn-primary shadow-md'
                    : 'bg-white/[0.04] text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 12-Column Editorial Showcase */}
        <div className="flex flex-col gap-16 lg:gap-24">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isEven = index % 2 === 0;
              const isMarketing = project.roleGroup === 'marketing';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55 }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center ${
                    isEven ? '' : 'lg:[&>*:first-child]:order-last'
                  }`}
                >
                  {/* Screenshot Mockup Frame (7 cols) */}
                  <div className="lg:col-span-7">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect details for ${project.title}`}
                      className={`shot-frame aspect-[16/10] w-full text-left group cursor-pointer border bg-[#0d1433] rounded-2xl overflow-hidden relative shadow-2xl block ${
                        isMarketing ? 'border-[var(--accent-marketing)]/35' : 'border-slate-800'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt || `${project.title} preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-[#0a0e27]/40 group-hover:bg-[#0a0e27]/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                        <span className="px-4 py-2 rounded-xl bg-slate-900/95 text-white text-xs font-semibold backdrop-blur-md border border-white/10 shadow-lg flex items-center gap-2">
                          <span>{isMarketing ? 'Inspect case study' : 'Inspect architecture'}</span>
                          <i
                            className={`bi bi-arrows-fullscreen text-[11px] ${
                              isMarketing ? 'text-marketing' : 'text-accent'
                            }`}
                            aria-hidden="true"
                          ></i>
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Narrative Specs (5 cols) */}
                  <div className="lg:col-span-5 flex flex-col items-start">
                    {/* Status Chip & Genre */}
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono font-medium ${
                          isMarketing
                            ? 'bg-[var(--accent-marketing)]/10 border-[var(--accent-marketing)]/30 text-marketing'
                            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isMarketing ? 'bg-[var(--accent-marketing)]' : 'bg-emerald-400'
                          }`}
                        ></span>
                        {project.status}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {project.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-white mb-2">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-400 text-[0.9375rem] leading-[1.75] mb-4">
                      {project.overview}
                    </p>

                    {/* Tech / Channel Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-wrap items-center gap-5 w-full">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-accent transition-colors"
                        >
                          <span>{isMarketing ? 'View campaign' : 'Live site'}</span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                            <path d="M7 7h10v10"></path>
                            <path d="M7 17 17 7"></path>
                          </svg>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                        >
                          <i className="bi bi-github" aria-hidden="true"></i>
                          <span>Source code</span>
                        </a>
                      )}

                      <button
                        onClick={() => setSelectedProject(project)}
                        className={`text-xs transition-colors font-mono underline underline-offset-4 ${
                          project.liveUrl || project.githubUrl ? 'ml-auto' : ''
                        } ${
                          isMarketing
                            ? 'text-marketing hover:text-white'
                            : 'text-slate-400 hover:text-accent'
                        }`}
                      >
                        Details &rarr;
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Modal Breakdown */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0e1538] border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <i className="bi bi-x-lg text-lg" aria-hidden="true"></i>
              </button>

              <div
                className={`flex items-center gap-2 mb-2 font-mono text-xs font-semibold uppercase ${
                  selectedProject.roleGroup === 'marketing' ? 'text-marketing' : 'text-accent'
                }`}
              >
                <span>{selectedProject.category}</span>
                <span>&bull;</span>
                <span className="text-emerald-400">{selectedProject.status}</span>
              </div>

              <h3 id="project-modal-title" className="font-display text-2xl font-bold text-white mb-1">
                {selectedProject.title}
              </h3>
              <p className="text-sm font-medium text-slate-400 mb-6">
                {selectedProject.subtitle}
              </p>

              <div className="rounded-xl overflow-hidden mb-6 border border-slate-800 aspect-[16/9]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-4 text-sm text-slate-300 mb-6">
                <div>
                  <h4
                    className={`font-semibold text-xs uppercase font-mono tracking-wider mb-1 ${
                      selectedProject.roleGroup === 'marketing' ? 'text-marketing' : 'text-accent'
                    }`}
                  >
                    {selectedProject.roleGroup === 'marketing' ? 'Campaign Challenge' : 'Operational Challenge'}
                  </h4>
                  <p className="text-slate-400 leading-relaxed">{selectedProject.problem}</p>
                </div>

                <div>
                  <h4
                    className={`font-semibold text-xs uppercase font-mono tracking-wider mb-1 ${
                      selectedProject.roleGroup === 'marketing' ? 'text-marketing' : 'text-accent'
                    }`}
                  >
                    {selectedProject.roleGroup === 'marketing' ? 'Strategy & Execution' : 'Engineering Solution'}
                  </h4>
                  <p className="text-slate-400 leading-relaxed">{selectedProject.solution}</p>
                </div>

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-xs uppercase font-mono tracking-wider mb-2.5 text-accent">
                      Key Architectural Modules
                    </h4>
                    <div className="space-y-2.5">
                      {selectedProject.features.map((feat, fIdx) => (
                        <div key={fIdx} className="p-3.5 rounded-xl bg-[#0a0f28]/70 border border-slate-800">
                          <h5 className="font-mono text-xs font-semibold text-white mb-1 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            {feat.title}
                          </h5>
                          <p className="text-xs text-slate-400 leading-relaxed pl-3.5">
                            {feat.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4
                    className={`font-semibold text-xs uppercase font-mono tracking-wider mb-1 ${
                      selectedProject.roleGroup === 'marketing' ? 'text-marketing' : 'text-accent'
                    }`}
                  >
                    Impact &amp; Deliverable
                  </h4>
                  <p className="text-slate-400 leading-relaxed">{selectedProject.metrics}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((t, idx) => (
                    <span key={idx} className="tag text-xs">{t}</span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary text-xs py-2 px-3.5"
                    >
                      <span>Live Site</span>
                      <i className="bi bi-box-arrow-up-right text-xs" aria-hidden="true"></i>
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost text-xs py-2 px-3.5"
                    >
                      <i className="bi bi-github" aria-hidden="true"></i>
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
