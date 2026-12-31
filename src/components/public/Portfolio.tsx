'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export type PublicProject = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  type: 'WEB' | 'MOBILE';
  category: string;
  statusLabel: string;
  summary: string;
  problem: string;
  myRole: string;
  solution: string;
  features: unknown;
  techStack: string[];
  coverImage: string;
  screenshots: Array<{ id: string; url: string; altText: string; caption: string | null }>;
  result: string;
  demoUrl: string | null;
  sourceUrl: string | null;
  featured: boolean;
};

export function Portfolio({ projects }: { projects: PublicProject[] }) {
  const [filter, setFilter] = useState<'all' | 'WEB' | 'MOBILE'>('all');
  const [selectedProject, setSelectedProject] = useState<PublicProject | null>(null);

  const filteredProjects = projects.filter((p) => (filter === 'all' ? true : p.type === filter));

  const parseFeatures = (features: unknown): Array<{ title: string; description: string }> => {
    if (!Array.isArray(features)) return [];
    return features.filter(
      (f): f is { title: string; description: string } =>
        typeof f === 'object' && f !== null && 'title' in f && 'description' in f
    );
  };

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#09090b] relative"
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
            <b className="text-zinc-950 dark:text-white">05</b> &middot; Selected work
          </span>
          <h2 className="section-title max-w-2xl">
            Production systems, shipped and maintained.
          </h2>
          <p className="section-intro">
            Platforms and applications I&apos;ve designed and engineered end-to-end. Built for real
            users, production operations, and data integrity.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-14">
          {[
            { id: 'all' as const, label: 'All Projects' },
            { id: 'WEB' as const, label: 'Web Applications' },
            { id: 'MOBILE' as const, label: 'Mobile Applications' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                filter === cat.id
                  ? 'btn-primary shadow-md'
                  : 'bg-white dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white border border-zinc-200 dark:border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-16 lg:gap-24">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isEven = index % 2 === 0;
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
                  <div className="lg:col-span-7">
                    <div
                      className="shot-frame aspect-[16/10] group cursor-pointer border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141417] rounded-2xl overflow-hidden relative shadow-xl"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Image
                        src={project.coverImage}
                        alt={`${project.title} screenshot`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                        <span className="px-4 py-2 rounded-xl bg-zinc-900/95 text-white text-xs font-semibold backdrop-blur-md border border-white/10 shadow-lg flex items-center gap-2">
                          <span>Inspect architecture</span>
                          <i className="bi bi-arrows-fullscreen text-[11px] text-accent"></i>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col items-start">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        {project.statusLabel}
                      </span>
                      <span className="font-mono text-xs text-zinc-500">{project.category}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-zinc-950 dark:text-white mb-2">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="btn btn-primary text-xs py-2 px-4"
                      >
                        Case Study
                      </button>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost text-xs py-2 px-4"
                        >
                          Live Demo <i className="bi bi-arrow-up-right text-[11px]"></i>
                        </a>
                      )}
                      {project.sourceUrl && (
                        <a
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost text-xs py-2 px-4"
                        >
                          Source <i className="bi bi-github text-xs"></i>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#111113] border border-zinc-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-xs text-accent">{selectedProject.category}</span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
                {selectedProject.subtitle && (
                  <p className="text-sm text-zinc-400 mt-1">{selectedProject.subtitle}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5"
                aria-label="Close project details"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-zinc-800 mb-6">
              <Image
                src={selectedProject.coverImage}
                alt={selectedProject.title}
                fill
                className="object-cover object-top"
              />
            </div>

            <div className="space-y-5 text-sm text-zinc-300 leading-relaxed">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-1">
                  My Role
                </h4>
                <p className="text-white font-medium">{selectedProject.myRole}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-1">
                  Problem
                </h4>
                <p>{selectedProject.problem}</p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-1">
                  Solution
                </h4>
                <p>{selectedProject.solution}</p>
              </div>

              {parseFeatures(selectedProject.features).length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-2">
                    Key Features
                  </h4>
                  <div className="space-y-3">
                    {parseFeatures(selectedProject.features).map((f, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-[#0d0d10] border border-zinc-800"
                      >
                        <div className="font-semibold text-white mb-1">{f.title}</div>
                        <div className="text-xs text-zinc-400">{f.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 mb-1">
                  Result
                </h4>
                <p className="text-emerald-400 font-medium">{selectedProject.result}</p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-800 flex flex-wrap gap-3">
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary text-xs"
                >
                  Open Live Demo
                </a>
              )}
              {selectedProject.sourceUrl && (
                <a
                  href={selectedProject.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost text-xs"
                >
                  View Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
