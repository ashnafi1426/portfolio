'use client';

import { motion } from 'framer-motion';

const careerTimeline = [
  {
    role: 'Full-Stack Web & Mobile App Developer',
    company: 'Freelance & Production Projects',
    period: '2024 — Present',
    location: 'Ethiopia',
    description:
      'Building full-stack web and mobile applications, REST APIs, and database-driven systems using Next.js, React, Vue.js, Laravel, Node.js, Flutter, and PostgreSQL.',
    achievements: [
      'Built Executive Hotel — Multi-Tenant Hotel SaaS with tenant isolation, QR dining, and automated VAT/service charge billing',
      'Built Kera Spare Tracker — Offline-First Multi-Tenant SaaS Mobile App in Flutter, Dart, Node.js, and Supabase',
      'Implemented secure authentication workflows, role-based access control, and relational schemas',
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'Qelem Meda',
    period: '3 Months',
    location: 'Ethiopia',
    description:
      'Gained practical experience in software development within a professional engineering environment.',
    achievements: [
      'Collaborated with team members and strengthened software development and problem-solving skills',
      'Improved technical knowledge through practical development tasks and debugging',
    ],
  },
  {
    role: 'B.Sc. in Software Engineering (Undergraduate)',
    company: 'Wollo University, Kombolcha Institute of Technology',
    period: 'Undergraduate Student',
    location: 'Kombolcha, Ethiopia',
    description:
      'Department of Software Engineering — core study in software architecture, data structures, algorithms, and database management systems.',
    achievements: [
      'Applying software engineering principles to real-world web and mobile systems',
      'Active builder of full-stack SaaS and offline-first mobile applications',
    ],
  },
];

const certifications = [
  { title: 'Full-Stack Web Development', issuer: 'Specialized Training', year: '2023', icon: 'bi-award' },
  { title: 'Modern Laravel & PHP Architecture', issuer: 'Course Certification', year: '2023', icon: 'bi-layers' },
  { title: 'React & Component Engineering', issuer: 'Modern Web Training', year: '2022', icon: 'bi-code-square' },
  { title: 'Relational Database Design with PostgreSQL', issuer: 'Backend Systems', year: '2022', icon: 'bi-database' },
];

export function Resume({ cvUrl }: { cvUrl: string | null }) {
  return (
    <section
      id="journey"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0d10] text-zinc-900 dark:text-white relative"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="section-label">
              <b className="text-zinc-900 dark:text-white">07</b> &middot; Journey &amp; Education
            </span>
            <h2 className="section-title max-w-2xl">
              Experience, study &amp; track record.
            </h2>
            <p className="section-intro">
              Academic foundation at KIOT combined with internship and production project
              engineering.
            </p>
          </div>

          {cvUrl && (
            <a
              href={cvUrl}
              download="Ashenafi_Sileshi_CV.jpg"
              className="btn btn-primary self-start md:self-auto shrink-0"
            >
              <span>Download Verified CV</span>
            </a>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            {careerTimeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-white dark:bg-[#111113] rounded-2xl p-6 sm:p-7 border border-zinc-200 dark:border-zinc-800 shadow-sm relative pl-7 sm:pl-8 before:absolute before:left-3 sm:before:left-4 before:top-8 before:bottom-8 before:w-0.5 before:bg-accent/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-semibold text-accent">{item.period}</span>
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    <i className="bi bi-geo-alt"></i>
                    <span>{item.location}</span>
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white mb-1">
                  {item.role}
                </h3>
                <h4 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
                  {item.company}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {item.description}
                </p>
                <ul className="space-y-1.5 pt-3 border-t border-zinc-200 dark:border-zinc-800">
                  {item.achievements.map((ach, aIdx) => (
                    <li
                      key={aIdx}
                      className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="text-accent font-bold">&bull;</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#111113] rounded-2xl p-6 sm:p-7 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-5">
                Technical Certifications &amp; Training
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-xl bg-zinc-50 dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 flex items-start gap-3.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#00a24b]/10 text-accent border border-[#00a24b]/25 flex items-center justify-center shrink-0 mt-0.5">
                      <i className={`bi ${cert.icon}`}></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-zinc-200 truncate">
                          {cert.title}
                        </h4>
                        <span className="font-mono text-[10px] text-zinc-500 ml-2">
                          {cert.year}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
