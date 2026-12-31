'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { submitContactMessageAction } from '@/lib/actions';

type ContactProps = {
  profile: {
    publicEmail: string;
    phone?: string | null;
    telegramUrl: string | null;
    linkedinUrl: string | null;
    githubUrl: string | null;
  };
  defaultProjectType?: string;
};

export function Contact({ profile, defaultProjectType = 'Web Applications' }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: defaultProjectType,
    budget: '',
    subject: '',
    message: '',
    website: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.publicEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);

    const result = await submitContactMessageAction(formData);
    setIsSubmitting(false);

    if (result.ok) {
      setStatusMessage({
        type: 'success',
        text: 'Thank you! Your message has been received and saved.',
      });
      setFormData({
        name: '',
        email: '',
        projectType: 'Web Application',
        budget: '',
        subject: '',
        message: '',
        website: '',
      });
    } else {
      setStatusMessage({
        type: 'error',
        text: result.error,
      });
    }
  };

  const contactChannels = [
    {
      label: 'Direct Email',
      value: profile.publicEmail,
      icon: 'bi-envelope-at-fill',
      action: copyEmail,
      actionLabel: copied ? 'Copied!' : 'Copy',
      isCopy: true,
    },
    ...(profile.telegramUrl
      ? [
          {
            label: 'Telegram',
            value: '@ashe1426',
            icon: 'bi-telegram',
            href: profile.telegramUrl,
            actionLabel: 'Direct chat â†’',
          },
        ]
      : []),
    ...(profile.linkedinUrl
      ? [
          {
            label: 'LinkedIn',
            value: 'Ashenafi Sileshi',
            icon: 'bi-linkedin',
            href: profile.linkedinUrl,
            actionLabel: 'View profile â†’',
          },
        ]
      : []),
    ...(profile.githubUrl
      ? [
          {
            label: 'GitHub',
            value: 'ashnafi1426',
            icon: 'bi-github',
            href: profile.githubUrl,
            actionLabel: 'Explore repositories â†’',
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-white dark:bg-[#09090b] text-zinc-950 dark:text-white relative"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-label">
            <b className="text-zinc-950 dark:text-white">08</b> &middot; Contact
          </span>
          <h2 className="section-title max-w-2xl">
            Have an idea? Let&apos;s build something useful.
          </h2>
          <p className="section-intro">
            Whether you have a specific project in mind, need full-stack engineering expertise, or
            want to discuss opportunities, I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-wrap gap-2.5 pb-1">
              {profile.phone && (
                <>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="btn btn-primary text-xs py-2 px-4"
                  >
                    <i className="bi bi-telephone-fill"></i>
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`https://wa.me/${profile.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost text-xs py-2 px-4"
                  >
                    <i className="bi bi-whatsapp text-accent"></i>
                    <span>WhatsApp</span>
                  </a>
                </>
              )}
              {profile.telegramUrl && (
                <a
                  href={profile.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost text-xs py-2 px-4"
                >
                  <i className="bi bi-telegram text-accent"></i>
                  <span>Telegram</span>
                </a>
              )}
            </div>
            {contactChannels.map((ch, idx) => (
              <div
                key={idx}
                className="bg-zinc-50 dark:bg-[#111113] rounded-2xl p-5 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#00a24b]/10 text-accent border border-[#00a24b]/25 flex items-center justify-center shrink-0">
                    <i className={`bi ${ch.icon}`}></i>
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {ch.label}
                    </div>
                    <div className="text-sm font-medium text-zinc-950 dark:text-white truncate">
                      {ch.value}
                    </div>
                  </div>
                </div>

                {ch.isCopy ? (
                  <button
                    type="button"
                    onClick={ch.action}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-white/5 hover:bg-zinc-100 dark:hover:bg-white/10 text-xs font-mono text-accent border border-zinc-200 dark:border-zinc-800 shrink-0"
                  >
                    {ch.actionLabel}
                  </button>
                ) : (
                  <a
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-accent hover:underline shrink-0"
                  >
                    {ch.actionLabel}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-50 dark:bg-[#111113] rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 space-y-5"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl bg-white dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-[var(--accent)]"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl bg-white dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-[var(--accent)]"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-type" className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full rounded-xl bg-white dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option value="Web Applications">Web Applications</option>
                    <option value="Mobile Applications">Mobile Applications</option>
                    <option value="Backend and APIs">Backend and APIs</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Content Creation (Vertical Video)">
                      Content Creation (Vertical Video)
                    </option>
                    <option value="Paid Advertising (Meta, TikTok, Google)">
                      Paid Advertising (Meta, TikTok, Google)
                    </option>
                    <option value="Full-Time / Contract Role">Full-Time / Contract Role</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-budget" className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Estimated Budget (Optional)
                  </label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full rounded-xl bg-white dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-[var(--accent)]"
                    placeholder="e.g. $1,000 - $3,000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-xl bg-white dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-[var(--accent)]"
                  placeholder="Project inquiry or collaboration"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl bg-white dark:bg-[#0d0d10] border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white focus:outline-none focus:border-[var(--accent)]"
                  placeholder="Tell me about your goals, timeline, and requirements..."
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`rounded-xl p-3.5 text-xs font-medium border ${
                    statusMessage.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary w-full py-3 rounded-xl disabled:opacity-60"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
