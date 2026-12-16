import { motion } from 'framer-motion';
import { useRole } from '../../context/RoleContext';
import {
  contentCalendarSample,
  engineeringProcess,
  monthlyReportMock,
  processSection,
  smmProcess,
} from '../../data/portfolioData';

const Process = ({
  process: customProcess,
  title,
  intro,
  label = processSection.label,
  number = processSection.number,
}) => {
  const { activeRole } = useRole();
  const isMarketingRole = activeRole === 'smm';

  const activeSteps =
    customProcess || (isMarketingRole ? smmProcess : engineeringProcess);

  const activeTitle =
    title ||
    (isMarketingRole
      ? 'How I grow brands from audit to scale.'
      : 'How I approach software problems.');

  const activeIntro =
    intro ||
    (isMarketingRole
      ? 'A 5-stage social media & digital growth cycle built for consistent execution and measurable results.'
      : processSection.intro);

  const pillarLookup = Object.fromEntries(
    contentCalendarSample.pillars.map((p) => [p.id, p])
  );

  return (
    <section id="process" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-14"
        >
          <span className={`section-label ${isMarketingRole ? 'text-marketing' : ''}`}>
            <b className="text-white">{number}</b> &middot; {label}
          </span>
          <h2 className="section-title max-w-2xl">
            {activeTitle}
          </h2>
          <p className="section-intro">
            {activeIntro}
          </p>
        </motion.div>

        {/* Process Step Cards */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${
            activeSteps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          }`}
        >
          {activeSteps.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`bg-[#0e1538] rounded-2xl p-5 border flex flex-col justify-between hover:border-slate-700 transition-colors ${
                step.isMarketing ? 'border-[var(--accent-marketing)]/35' : 'border-slate-800'
              }`}
            >
              <div>
                <div
                  className={`font-mono text-2xl font-bold mb-3 opacity-90 ${
                    step.isMarketing ? 'text-marketing' : 'text-accent'
                  }`}
                >
                  {step.step}
                </div>
                <h3 className="font-display text-base font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {step.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-slate-800/80">
                {step.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className={`font-bold ${step.isMarketing ? 'text-marketing' : 'text-accent'}`}>
                      &bull;
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Marketing Visuals: 30-Day Content Calendar + Monthly Report Mock Card */}
        {isMarketingRole && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Static Data-Driven 30-Day Content Calendar */}
            <div className="lg:col-span-7 bg-[#0e1538] rounded-2xl p-6 border border-[var(--accent-marketing)]/30">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {contentCalendarSample.heading}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {contentCalendarSample.subheading}
                  </p>
                </div>
              </div>

              {/* Pillar Legend */}
              <div className="flex flex-wrap gap-2 mb-4">
                {contentCalendarSample.pillars.map((pillar) => (
                  <span
                    key={pillar.id}
                    className={`px-2 py-0.5 rounded-md border text-[10px] font-mono ${pillar.colorClass}`}
                  >
                    {pillar.label}
                  </span>
                ))}
              </div>

              {/* 30-Day Grid */}
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                {contentCalendarSample.days.map((item) => {
                  const pillar = pillarLookup[item.pillar];
                  return (
                    <div
                      key={item.day}
                      className={`p-2 rounded-lg border text-center ${
                        pillar ? pillar.colorClass : 'bg-[#0a0f28] border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="font-mono text-[10px] font-bold">
                        D{String(item.day).padStart(2, '0')}
                      </div>
                      <div className="text-[10px] truncate mt-0.5">
                        {pillar ? pillar.label : item.pillar}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Monthly Report Mock Card */}
            <div className="lg:col-span-5 bg-[#0e1538] rounded-2xl p-6 border border-[var(--accent-marketing)]/30">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {monthlyReportMock.heading}
                  </h3>
                  <p className="text-xs font-mono text-marketing">
                    {monthlyReportMock.periodLabel}
                  </p>
                </div>
                <i className="bi bi-bar-chart-line text-xl text-marketing" aria-hidden="true"></i>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {monthlyReportMock.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="p-3 rounded-xl bg-[#0a0f28]/80 border border-slate-800"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {kpi.label}
                    </div>
                    <div className="font-display text-sm font-bold text-marketing mt-1 truncate">
                      {kpi.value}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                      {kpi.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Process;
