import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const PLATFORM_ICON_MAP = {
  instagram: 'bi-instagram',
  tiktok: 'bi-tiktok',
  linkedin: 'bi-linkedin',
  facebook: 'bi-facebook',
  telegram: 'bi-telegram',
  youtube: 'bi-youtube',
  x: 'bi-twitter-x',
  twitter: 'bi-twitter-x',
};

function isPlaceholderValue(val) {
  return !val || String(val).trim().startsWith('TODO_');
}

function parseNumericResult(raw) {
  const str = String(raw || '').trim();
  const match = str.match(/^([^0-9.-]*)(-?\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return null;
  const numeric = parseFloat(match[2].replace(/,/g, ''));
  if (Number.isNaN(numeric)) return null;
  const decimals = (match[2].split('.')[1] || '').length;
  return { prefix: match[1], target: numeric, suffix: match[3], decimals };
}

const CountUpValue = ({ value }) => {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  const isPlaceholder = isPlaceholderValue(value);
  const parsed = !isPlaceholder ? parseNumericResult(value) : null;

  useEffect(() => {
    if (isPlaceholder || !parsed || shouldReduceMotion || hasAnimated.current) {
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    let rafId = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        const duration = 800;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = parsed.target * eased;
          const formatted =
            parsed.decimals > 0
              ? current.toFixed(parsed.decimals)
              : Math.round(current).toLocaleString();
          setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        rafId = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isPlaceholder, parsed, shouldReduceMotion, value]);

  if (isPlaceholder) {
    return (
      <span className="text-xs font-mono text-amber-300/90">
        Add real result
      </span>
    );
  }

  return <span ref={ref}>{display}</span>;
};

const CaseStudyCard = ({ study, index, onSelect }) => {
  const isPlaceholderBrand = isPlaceholderValue(study.brand);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="bg-[#0e1538] rounded-2xl border border-[var(--accent-marketing)]/35 overflow-hidden shadow-sm hover:border-[var(--accent-marketing)]/70 transition-colors flex flex-col"
    >
      {/* Hero Image or Mockup Frame */}
      <button
        type="button"
        onClick={() => onSelect(study)}
        aria-label={`Open case study details for ${isPlaceholderBrand ? 'Social Media Case Study' : study.brand}`}
        className="relative aspect-[16/10] w-full bg-[#0a0f28] border-b border-slate-800 overflow-hidden group text-left block"
      >
        {study.heroImage ? (
          <img
            src={study.heroImage}
            alt={`${study.brand} campaign preview`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#13193b] to-[#0a0f28] text-center">
            <div className="w-11 h-11 rounded-xl bg-[var(--accent-marketing)]/15 border border-[var(--accent-marketing)]/35 flex items-center justify-center text-marketing mb-3">
              <i className="bi bi-megaphone-fill text-lg" aria-hidden="true"></i>
            </div>
            <span className="font-mono text-xs text-slate-300 font-semibold">
              {isPlaceholderBrand ? 'Add real result' : study.brand}
            </span>
            <span className="font-mono text-[11px] text-slate-500 mt-1">
              Campaign mockup &middot; Click to inspect
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-[#0a0e27]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="px-3.5 py-1.5 rounded-xl bg-slate-900/95 text-white text-xs font-semibold border border-white/10 flex items-center gap-2">
            <span>Inspect case study</span>
            <i className="bi bi-arrows-fullscreen text-[11px] text-marketing" aria-hidden="true"></i>
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-marketing)]/15 border border-[var(--accent-marketing)]/35 text-[11px] font-mono font-semibold text-marketing">
              {isPlaceholderValue(study.industry) ? 'Add real result' : study.industry}
            </span>

            <div className="flex items-center gap-2 text-slate-300">
              {study.platforms.map((platform, pIdx) => {
                const icon = PLATFORM_ICON_MAP[platform.toLowerCase()] || 'bi-share';
                return (
                  <span
                    key={pIdx}
                    title={platform}
                    className="w-7 h-7 rounded-lg bg-[#0a0f28] border border-slate-800 flex items-center justify-center text-xs text-marketing"
                  >
                    <i className={`bi ${icon}`} aria-hidden="true"></i>
                  </span>
                );
              })}
            </div>
          </div>

          <h3 className="font-display text-xl font-bold text-white mb-1">
            {isPlaceholderBrand ? 'Add real result' : study.brand}
          </h3>
          <p className="text-xs font-mono text-slate-400">
            {study.role} &middot; {isPlaceholderValue(study.period) ? 'Period pending' : study.period}
          </p>
        </div>

        {/* 3 Headline Result Numbers */}
        <dl className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/80">
          {study.results.slice(0, 3).map((res, rIdx) => (
            <div key={rIdx} className="p-2.5 rounded-xl bg-[#0a0f28]/70 border border-slate-800/80">
              <dd className="font-display text-sm sm:text-base font-bold text-marketing truncate">
                <CountUpValue value={res.value} />
              </dd>
              <dt className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mt-0.5 truncate">
                {res.label}
              </dt>
            </div>
          ))}
        </dl>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => onSelect(study)}
            className="text-xs font-mono text-marketing hover:text-white underline underline-offset-4 transition-colors"
          >
            View Challenge &rarr; Results
          </button>
          {study.link && !isPlaceholderValue(study.link) && (
            <a
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              Account &rarr;
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default CaseStudyCard;
