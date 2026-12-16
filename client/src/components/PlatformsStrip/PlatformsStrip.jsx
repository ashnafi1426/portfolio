import { useRole } from '../../context/RoleContext';
import {
  marketingTools,
  socialPlatforms,
  technologiesStrip,
} from '../../data/portfolioData';

const PlatformsStrip = () => {
  const { activeRole } = useRole();
  const isMarketing = activeRole === 'smm';

  const marketingItems = [
    ...socialPlatforms.map((platform) => ({
      name: platform.name,
      icon: platform.icon,
      isMarketing: true,
    })),
    ...marketingTools.map((tool) => ({
      name: tool.name,
      icon: tool.icon,
      isMarketing: true,
    })),
    ...technologiesStrip.filter((t) => t.isMarketing),
  ];

  const devItems = technologiesStrip.filter((t) => !t.isMarketing);

  const items = isMarketing ? marketingItems : devItems;
  const label = isMarketing
    ? 'Social Platforms & Marketing Toolkit'
    : 'Engineering & Mobile Stack';

  return (
    <div className="border-y border-slate-800/80 bg-[#070b1e]/60 py-4 overflow-hidden">
      <div className="container-site mb-2">
        <span className="font-mono text-[10px] sm:text-xs tracking-wider uppercase text-slate-400">
          {label}
        </span>
      </div>
      <div className="relative flex overflow-x-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-6 sm:gap-8 items-center py-1">
          {[...items, ...items, ...items].map((item, idx) => (
            <div
              key={idx}
              className={`inline-flex items-center gap-2 text-xs sm:text-sm font-mono px-3 py-1.5 rounded-lg border shadow-sm shrink-0 ${
                item.isMarketing
                  ? 'text-slate-200 bg-[#141129] border-[var(--accent-marketing)]/35'
                  : 'text-slate-300 bg-[#0e1538] border-slate-800'
              }`}
            >
              <i
                className={`bi ${item.icon} ${item.isMarketing ? 'text-marketing' : 'text-accent'}`}
                aria-hidden="true"
              ></i>
              <span className="font-medium">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlatformsStrip;
