'use client';

import { motion } from 'framer-motion';

type AboutProps = {
  profile: {
    role: string;
    aboutText: string;
    location: string;
    availability: string;
    yearsExperience: string;
    cvUrl: string | null;
  };
};

export function About({ profile }: AboutProps) {
  const paragraphs = profile.aboutText.split('\n\n').filter(Boolean);
  const detailsList = [
    { label: 'Location', value: profile.location },
    { label: 'Availability', value: profile.availability, isLive: true },
    { label: 'Experience', value: `${profile.yearsExperience} years` },
    { label: 'Role', value: profile.role },
    { label: 'Education', value: 'Software Engineering, KIOT' },
  ];

  return (
    <section
      id="about"
      className="py-20 lg:py-28 border-b border-slate-800/80 bg-canvas relative"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">
            <b className="text-white">01</b> &middot; About
          </span>
          <h2 className="section-title max-w-2xl">Reliable software for real operations.</h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 space-y-5 text-slate-400 text-base sm:text-[1.0625rem] leading-[1.75]"
          >
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <div className="pt-4 flex flex-wrap gap-4">
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download="Ashenafi_Sileshi_Resume.pdf"
                  className="btn btn-primary"
                >
                  <span>Download Resume</span>
                </a>
              )}
              <a href="#contact" className="btn btn-ghost">
                <span>Get in touch</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 md:col-start-8"
          >
            <dl className="flex flex-col divide-y divide-slate-800/80 border-y border-slate-800/80">
              {detailsList.map((item, idx) => (
                <div key={idx} className="py-4">
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-white text-[0.9375rem]">
                    {item.isLive && <span className="status-dot" />}
                    <span>{item.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
