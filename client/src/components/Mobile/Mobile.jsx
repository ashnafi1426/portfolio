import { motion } from 'framer-motion';
import { mobileProjects, mobileSkills } from '../../data/portfolioData';

const Mobile = () => {
  const hasProjects = mobileProjects && mobileProjects.length > 0;

  return (
    <section id="mobile" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="section-label">
            <b className="text-white">Mobile</b> &middot; Apps &amp; Growth
          </span>
          <h2 className="section-title max-w-2xl">
            {mobileSkills.title}
          </h2>
          <p className="section-intro">
            {mobileSkills.description}
          </p>
        </motion.div>
        
        {hasProjects ? (
          /* Real Mobile Apps: CSS-only Phone-Frame Mockup Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileProjects.map((app) => (
              <article
                key={app.id}
                className="bg-[#0e1538] rounded-2xl p-6 border border-slate-800 flex flex-col items-center text-center gap-5"
              >
                {/* CSS-Only Phone Frame */}
                <div className="w-52 rounded-[2.25rem] border-[6px] border-slate-800 bg-[#070b1e] p-2.5 shadow-2xl">
                  <div className="w-16 h-1.5 rounded-full bg-slate-800 mx-auto mb-2.5" aria-hidden="true" />
                  <div className="aspect-[9/16] w-full rounded-[1.5rem] overflow-hidden bg-[#0a0f28] border border-slate-800/80 flex items-center justify-center">
                    {app.image ? (
                      <img
                        src={app.image}
                        alt={`${app.title} mobile preview`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="p-4 flex flex-col items-center justify-center text-center">
                        <i className="bi bi-phone text-2xl text-accent mb-2" aria-hidden="true"></i>
                        <span className="font-mono text-xs text-white font-semibold">{app.title}</span>
                      </div>
                    )}
                  </div>
                  <div className="w-14 h-1 rounded-full bg-slate-800 mx-auto mt-2.5" aria-hidden="true" />
                </div>

                {/* App Metadata & Links */}
                <div className="w-full text-left flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400 mb-2">
                      {app.status}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mb-1.5">
                      {app.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                      {app.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {app.tech.map((t, i) => (
                        <span key={i} className="tag">{t}</span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-800 text-xs font-mono">
                      {app.storeUrl && (
                        <a
                          href={app.storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          Store &rarr;
                        </a>
                      )}
                      {app.apkUrl && (
                        <a
                          href={app.apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent hover:underline"
                        >
                          APK &rarr;
                        </a>
                      )}
                      {(app.githubUrl || app.link) && (
                        <a
                          href={app.githubUrl || app.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-300 hover:text-white"
                        >
                          GitHub &rarr;
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Honest "Currently building" State */
          <div className="bg-[#0e1538] rounded-2xl p-6 sm:p-8 border border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-slate-800 text-accent flex items-center justify-center text-xl">
                  <i className={`bi ${mobileSkills.icon}`} aria-hidden="true"></i>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[11px] font-mono text-amber-300 mb-1">
                    Currently building
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    Mobile Engineering Learning Stack &amp; Roadmap
                  </h3>
                </div>
              </div>

              <a href="#contact" className="btn btn-primary text-xs sm:text-sm py-2.5 px-5">
                Let&apos;s build your app
              </a>
            </div>

            {/* Learning Stack */}
            <div className="mb-8">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                Current Learning Stack
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {mobileSkills.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#0a0f28]/70 border border-slate-800 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#131b44] text-slate-400 border border-slate-800 shrink-0">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Step Roadmap */}
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">
                Build Roadmap
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mobileSkills.roadmap.map((item) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-xl bg-[#0a0f28]/60 border border-slate-800"
                  >
                    <div className="font-mono text-xs font-bold text-accent mb-1">
                      {item.step}
                    </div>
                    <div className="font-display text-sm font-bold text-white mb-1">
                      {item.title}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Marketing + Mobile Differentiator */}
        <div className="mt-10 bg-[#0e1538] rounded-2xl p-6 sm:p-8 border border-[var(--accent-marketing)]/30">
          <div className="mb-5">
            <span className="font-mono text-xs uppercase tracking-wider text-marketing font-semibold">
              Growth Differentiator
            </span>
            <h3 className="font-display text-xl font-bold text-white mt-1">
              How my marketing background makes mobile apps perform better.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {mobileSkills.marketingEdge.map((edge) => (
              <div
                key={edge.title}
                className="p-4 rounded-xl bg-[#0a0f28]/70 border border-slate-800"
              >
                <h4 className="font-display text-sm font-bold text-white mb-1.5">
                  {edge.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {edge.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mobile;
