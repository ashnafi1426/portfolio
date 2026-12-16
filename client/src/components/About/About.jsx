import { motion } from 'framer-motion';
import { aboutSection, personalData } from '../../data/portfolioData';
import { downloadCV } from '../../utils/downloadCV';

const About = () => {
  const handleDownload = async () => {
    await downloadCV(personalData.resumeFileName);
  };

  return (
    <section id="about" className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label text-marketing">
            <b className="text-white">{aboutSection.number}</b> &middot; {aboutSection.label}
          </span>
          <h2 className="section-title max-w-2xl">
            {aboutSection.heading}
          </h2>
        </motion.div>

        {/* 2-Column Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 space-y-5 text-slate-400 text-base sm:text-[1.0625rem] leading-[1.75]"
          >
            {aboutSection.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Bridge Box: I also build the platform */}
            <div className="p-5 rounded-2xl bg-[#0e1538] border border-slate-800">
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                {aboutSection.platformBridgeTitle}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {aboutSection.platformBridgeParagraph}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href={`#${aboutSection.primaryCtaTarget}`}
                className="btn btn-marketing"
              >
                <span>{aboutSection.primaryCtaLabel}</span>
              </a>
              <button
                onClick={handleDownload}
                className="btn btn-ghost"
              >
                <span>{aboutSection.secondaryCtaLabel}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Metadata Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 md:col-start-8"
          >
            <dl className="flex flex-col divide-y divide-slate-800/80 border-y border-slate-800/80">
              {aboutSection.detailsList.map((item, idx) => (
                <div key={idx} className="py-4">
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-slate-400">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1.5 flex items-center gap-2 text-[0.9375rem] ${
                      item.isMarketing ? 'text-marketing font-semibold' : 'text-white'
                    }`}
                  >
                    {item.isLive && <span className="status-dot" />}
                    <span>{item.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* 3 Value Cards: Strategy, Creative, Data */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {aboutSection.valueCards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-[#0e1538] rounded-2xl p-6 border border-[var(--accent-marketing)]/30"
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-marketing)]/15 border border-[var(--accent-marketing)]/30 text-marketing flex items-center justify-center text-lg mb-4">
                <i className={`bi ${card.icon}`} aria-hidden="true"></i>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
