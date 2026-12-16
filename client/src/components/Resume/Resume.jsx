import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  careerTimeline,
  certifications,
  cvVariants,
  resumeSection,
  testimonialsSection,
} from '../../data/portfolioData';
import { downloadCV } from '../../utils/downloadCV';

const Resume = () => {
  const [isCvMenuOpen, setIsCvMenuOpen] = useState(false);
  const cvMenuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (cvMenuRef.current && !cvMenuRef.current.contains(e.target)) {
        setIsCvMenuOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsCvMenuOpen(false);
    };
    if (isCvMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
      document.addEventListener('keydown', handleKey);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isCvMenuOpen]);

  const handleDownloadVariant = async (variant) => {
    setIsCvMenuOpen(false);
    await downloadCV(variant.fileName, variant.path);
  };

  const hasCertifications = certifications && certifications.length > 0;
  const hasTestimonials =
    testimonialsSection?.items && testimonialsSection.items.length > 0;

  return (
    <section id="journey" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="section-label text-marketing">
              <b className="text-white">{resumeSection.number}</b> &middot; {resumeSection.label}
            </span>
            <h2 className="section-title max-w-2xl">
              {resumeSection.heading}
            </h2>
            <p className="section-intro">
              {resumeSection.intro}
            </p>
          </div>

          {/* Download CV Dropdown */}
          <div className="relative self-start md:self-auto shrink-0" ref={cvMenuRef}>
            <button
              type="button"
              onClick={() => setIsCvMenuOpen((prev) => !prev)}
              aria-expanded={isCvMenuOpen}
              aria-haspopup="menu"
              className="btn btn-marketing inline-flex items-center gap-2"
            >
              <span>{resumeSection.downloadButtonLabel}</span>
              <i
                className={`bi ${isCvMenuOpen ? 'bi-chevron-up' : 'bi-chevron-down'} text-xs`}
                aria-hidden="true"
              ></i>
            </button>

            {isCvMenuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-xl bg-[#0e1538] border border-slate-700/80 shadow-2xl p-1.5 z-30"
              >
                {cvVariants.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleDownloadVariant(variant)}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-medium text-slate-200 hover:bg-white/[0.06] hover:text-white flex items-center justify-between gap-2 transition-colors"
                  >
                    <span>{variant.label}</span>
                    <i className="bi bi-download text-marketing" aria-hidden="true"></i>
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Timeline */}
          <div className="lg:col-span-7 space-y-6">
            {careerTimeline.map((item, idx) => {
              const isMarketing = item.type === 'marketing';
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`bg-[#0e1538] rounded-2xl p-6 sm:p-7 border shadow-sm relative pl-7 sm:pl-8 before:absolute before:left-3 sm:before:left-4 before:top-8 before:bottom-8 before:w-0.5 ${
                    isMarketing
                      ? 'border-[var(--accent-marketing)]/35 before:bg-[var(--accent-marketing)]/50'
                      : 'border-slate-800 before:bg-[var(--accent)]/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isMarketing ? 'text-marketing' : 'text-accent'
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <i className="bi bi-geo-alt" aria-hidden="true"></i>
                      <span>{item.location}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-1">
                    {item.role}
                  </h3>
                  <h4 className="text-sm font-semibold text-slate-300 mb-3">
                    {item.company}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-slate-800">
                    {item.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className={`font-bold ${isMarketing ? 'text-marketing' : 'text-accent'}`}>
                          &bull;
                        </span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Certifications & Continuous Focus */}
          <div className="lg:col-span-5 space-y-6">
            {hasCertifications && (
              <div className="bg-[#0e1538] rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-sm">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-5">
                  {resumeSection.certificationsHeading}
                </h3>

                <div className="space-y-3">
                  {certifications.map((cert, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-3.5 rounded-xl bg-[#0a0f28]/60 border border-slate-800 flex items-start gap-3.5"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg bg-white/[0.04] border border-slate-800 flex items-center justify-center shrink-0 mt-0.5 ${
                          cIdx === 0 ? 'text-marketing' : 'text-accent'
                        }`}
                      >
                        <i className={`bi ${cert.icon}`} aria-hidden="true"></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-semibold text-slate-200 truncate">
                            {cert.title}
                          </h4>
                          <span className="font-mono text-[10px] text-slate-400 shrink-0">
                            {cert.year}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Summary Pill */}
            <div className="p-5 rounded-2xl bg-[var(--accent-marketing)]/5 border border-[var(--accent-marketing)]/25 text-xs text-slate-300 leading-relaxed">
              <strong className="text-white block mb-1 font-mono uppercase text-[11px]">
                {resumeSection.academicNoteTitle}:
              </strong>
              {resumeSection.academicNoteBody}
            </div>
          </div>
        </div>

        {/* Client Testimonials (hidden if empty) */}
        {hasTestimonials && (
          <div className="mt-12 pt-10 border-t border-slate-800/80">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-6">
              {testimonialsSection.heading}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonialsSection.items.map((item, tIdx) => (
                <blockquote
                  key={tIdx}
                  className="bg-[#0e1538] rounded-2xl p-6 border border-[var(--accent-marketing)]/25 flex flex-col justify-between gap-4"
                >
                  <p className="text-sm text-slate-300 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="pt-3 border-t border-slate-800/80">
                    <div className="text-sm font-semibold text-white">{item.author}</div>
                    <div className="text-xs font-mono text-marketing">{item.role}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Resume;
