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
      className="py-16 lg:py-24 border-b border-zinc-200 bg-white text-zinc-900 relative"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">
            <b className="text-zinc-900">01</b> &middot; About
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.15] max-w-2xl">
            Reliable software for real operations.
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-7 space-y-4 text-zinc-600 text-base sm:text-[1.0625rem] leading-[1.75]"
          >
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <div className="pt-4 flex flex-wrap gap-4">
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  download="Ashenafi_Sileshi_CV.jpg"
                  className="btn btn-primary"
                >
                  <span>Download Resume</span>
                </a>
              )}
              <a
                href="#contact"
                className="btn border border-zinc-300 text-zinc-900 hover:border-accent hover:text-accent bg-white"
              >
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
            <dl className="flex flex-col divide-y divide-zinc-200 border-y border-zinc-200 bg-zinc-50/70 rounded-2xl px-6 py-2">
              {detailsList.map((item, idx) => (
                <div key={idx} className="py-4">
                  <dt className="font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-zinc-950 font-medium text-[0.9375rem]">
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
