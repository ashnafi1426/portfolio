import { useState } from 'react';
import { contentShowcase } from '../../data/portfolioData';

const ASPECT_CLASS = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  reel: 'aspect-[9/16]',
};

const PLATFORM_BADGE_ICON = {
  instagram: 'bi-instagram',
  tiktok: 'bi-tiktok',
  linkedin: 'bi-linkedin',
  facebook: 'bi-facebook',
  telegram: 'bi-telegram',
  youtube: 'bi-youtube',
  x: 'bi-twitter-x',
};

function isMissing(val) {
  return !val || String(val).trim().startsWith('TODO_');
}

const ShowcaseTile = ({ item }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = Boolean(item.image) && !imgFailed;
  const aspectClass = ASPECT_CLASS[item.aspect] || 'aspect-square';
  const icon = PLATFORM_BADGE_ICON[item.platform.toLowerCase()] || 'bi-share';

  return (
    <div className="break-inside-avoid mb-4 bg-[#0e1538] rounded-2xl border border-slate-800 overflow-hidden">
      <div className={`relative w-full ${aspectClass} bg-[#0a0f28]`}>
        {hasImage ? (
          <img
            src={item.image}
            alt={isMissing(item.title) ? `${item.platform} sample` : item.title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center border-b border-slate-800/80">
            <i className={`bi ${icon} text-2xl text-marketing mb-2`} aria-hidden="true"></i>
            <span className="font-mono text-xs text-slate-300 font-semibold">{item.format}</span>
            <span className="font-mono text-[11px] text-amber-300/90 mt-1">Add real result</span>
          </div>
        )}

        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0a0e27]/90 border border-slate-700/80 text-[11px] font-mono text-white">
          <i className={`bi ${icon} text-marketing`} aria-hidden="true"></i>
          <span>{item.platform}</span>
        </span>
      </div>

      <div className="p-3.5">
        <div className="text-xs font-semibold text-white truncate">
          {isMissing(item.title) ? 'Add real result' : item.title}
        </div>
        <div className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
          {isMissing(item.metric) ? 'Drop image in public/images/social/' : item.metric}
        </div>
      </div>
    </div>
  );
};

const ContentShowcase = () => {
  return (
    <div className="mt-16 pt-12 border-t border-slate-800/80">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold">
            Content Showcase
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            Best posts, carousels &amp; reels.
          </h3>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Assets folder: <code>public/images/social/</code>
        </span>
      </div>

      <div className="columns-1 xs:columns-2 lg:columns-4 gap-4">
        {contentShowcase.map((item) => (
          <ShowcaseTile key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ContentShowcase;
