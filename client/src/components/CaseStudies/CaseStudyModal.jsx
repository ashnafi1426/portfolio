import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function isMissing(val) {
  return !val || String(val).trim().startsWith('TODO_');
}

const BeforeAfterChart = ({ beforeAfter }) => {
  const hasNumbers =
    beforeAfter &&
    typeof beforeAfter.beforeValue === 'number' &&
    typeof beforeAfter.afterValue === 'number' &&
    beforeAfter.afterValue > 0;

  if (!hasNumbers) {
    return (
      <div className="p-4 rounded-xl bg-[#0a0f28]/70 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold">
            Before / After Growth
          </h4>
          <span className="font-mono text-[11px] text-amber-300/90">Add real result</span>
        </div>
        <svg viewBox="0 0 260 80" className="w-full h-20" role="img" aria-label="Before and after growth chart placeholder">
          <line x1="20" y1="64" x2="240" y2="64" stroke="#1e293b" strokeWidth="1.5" />
          <rect x="65" y="44" width="36" height="20" rx="4" fill="#1e293b" />
          <rect x="160" y="24" width="36" height="40" rx="4" fill="rgba(255,90,54,0.25)" stroke="#ff5a36" strokeDasharray="3 3" />
          <text x="83" y="76" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">Before</text>
          <text x="178" y="76" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="monospace">After</text>
        </svg>
      </div>
    );
  }

  const maxVal = Math.max(beforeAfter.beforeValue, beforeAfter.afterValue, 1);
  const beforeHeight = Math.max(8, Math.round((beforeAfter.beforeValue / maxVal) * 52));
  const afterHeight = Math.max(8, Math.round((beforeAfter.afterValue / maxVal) * 52));

  return (
    <div className="p-4 rounded-xl bg-[#0a0f28]/70 border border-slate-800">
      <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-2">
        Before / After Growth ({beforeAfter.unit})
      </h4>
      <svg viewBox="0 0 260 92" className="w-full h-24" role="img" aria-label="Before and after growth comparison chart">
        <line x1="20" y1="68" x2="240" y2="68" stroke="#1e293b" strokeWidth="1.5" />
        <rect x="62" y={68 - beforeHeight} width="42" height={beforeHeight} rx="5" fill="#334155" />
        <rect x="156" y={68 - afterHeight} width="42" height={afterHeight} rx="5" fill="#ff5a36" />
        <text x="83" y={62 - beforeHeight} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
          {beforeAfter.beforeValue.toLocaleString()}
        </text>
        <text x="177" y={62 - afterHeight} textAnchor="middle" fill="#ff826b" fontSize="10" fontWeight="bold" fontFamily="monospace">
          {beforeAfter.afterValue.toLocaleString()}
        </text>
        <text x="83" y="82" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
          {beforeAfter.beforeLabel || 'Before'}
        </text>
        <text x="177" y="82" textAnchor="middle" fill="#f8fafc" fontSize="9" fontFamily="monospace">
          {beforeAfter.afterLabel || 'After'}
        </text>
      </svg>
    </div>
  );
};

const CaseStudyModal = ({ study, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (study) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="smm-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0e1538] border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close case study modal"
            >
              <i className="bi bi-x-lg text-lg" aria-hidden="true"></i>
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-xs text-marketing font-semibold uppercase">
              <span>{isMissing(study.industry) ? 'Add real result' : study.industry}</span>
              <span>&bull;</span>
              <span className="text-slate-300">{isMissing(study.period) ? 'Period pending' : study.period}</span>
            </div>

            <h3 id="smm-modal-title" className="font-display text-2xl font-bold text-white mb-1">
              {isMissing(study.brand) ? 'Add real result' : study.brand}
            </h3>
            <p className="text-sm text-slate-400 mb-6">
              {study.role} &middot; {study.platforms.join(', ')}
            </p>

            {/* Challenge -> Strategy -> Execution -> Results */}
            <div className="space-y-5 mb-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-1.5">
                  01 &middot; Challenge
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {isMissing(study.challenge) ? 'Add real result' : study.challenge}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0a0f28]/60 border border-slate-800">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-2">
                    02 &middot; Strategy
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {study.strategy.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-marketing font-bold">&bull;</span>
                        <span>{isMissing(item) ? 'Add real result' : item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#0a0f28]/60 border border-slate-800">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-2">
                    03 &middot; Execution
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {study.execution.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-marketing font-bold">&bull;</span>
                        <span>{isMissing(item) ? 'Add real result' : item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 04 Results + Plain SVG Before/After Mini-Chart */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-3">
                  04 &middot; Results
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  {study.results.map((res, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#0a0f28]/80 border border-slate-800">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {res.label}
                      </div>
                      <div className="font-display text-lg font-bold text-marketing mt-1">
                        {isMissing(res.value) ? 'Add real result' : res.value}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {isMissing(res.note) ? 'Pending verification' : res.note}
                      </div>
                    </div>
                  ))}
                </div>

                <BeforeAfterChart beforeAfter={study.beforeAfter} />
              </div>

              {/* Gallery of Post / Reel / Story Samples */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-3">
                  Post, Reel &amp; Story Samples
                </h4>
                {study.visuals && study.visuals.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {study.visuals.map((src, vIdx) => (
                      <div key={vIdx} className="aspect-[4/5] rounded-xl overflow-hidden border border-slate-800 bg-[#0a0f28]">
                        <img
                          src={src}
                          alt={`${study.brand} sample ${vIdx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-3">
                    {['Post Sample', 'Reel Sample', 'Story Sample'].map((label) => (
                      <div
                        key={label}
                        className="aspect-[4/5] rounded-xl border border-dashed border-slate-700 bg-[#0a0f28]/50 flex flex-col items-center justify-center p-3 text-center"
                      >
                        <i className="bi bi-image text-slate-500 text-lg mb-1" aria-hidden="true"></i>
                        <span className="font-mono text-[10px] text-slate-400">{label}</span>
                        <span className="font-mono text-[10px] text-amber-300/80 mt-0.5">Add real result</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Insights & Lessons Box */}
              <div className="p-4 rounded-xl bg-[var(--accent-marketing)]/10 border border-[var(--accent-marketing)]/30">
                <h4 className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold mb-1.5">
                  Insights &amp; Lessons
                </h4>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {isMissing(study.insights) ? 'Add real result' : study.insights}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyModal;
