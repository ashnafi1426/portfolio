import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { contactSection, personalData } from '../../data/portfolioData';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    need: contactSection.needOptions[0],
    subject: contactSection.needOptions[0],
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const messageInputRef = useRef(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSelectNeed = (option) => {
    setFormData((prev) => ({
      ...prev,
      need: option,
      subject: option,
    }));
  };

  const handleAuditCta = () => {
    setFormData((prev) => ({
      ...prev,
      need: 'Social media management',
      subject: 'Free 15-min Social Media Audit',
    }));
    messageInputRef.current?.focus();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailJsPayload = {
      need: formData.need,
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || formData.need,
      message: formData.message,
      to_email: personalData.email,
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: emailJsPayload,
          }),
        });
        if (res.ok) {
          setIsSubmitting(false);
          setStatusMessage({
            type: 'success',
            text: 'Message sent! I will get back to you within 24 hours.',
          });
          setFormData({
            name: '',
            email: '',
            need: contactSection.needOptions[0],
            subject: contactSection.needOptions[0],
            message: '',
          });
          return;
        }
      } catch {
        // Fallback to mailto draft below
      }
    }

    const subjectEncoded = encodeURIComponent(
      `[Portfolio Inquiry: ${emailJsPayload.need}] ${emailJsPayload.subject}`
    );
    const bodyEncoded = encodeURIComponent(
      `Hello Ashenafi,\n\nNeed: ${emailJsPayload.need}\nName: ${emailJsPayload.from_name}\nEmail: ${emailJsPayload.from_email}\n\nMessage:\n${emailJsPayload.message}\n`
    );

    window.location.href = `mailto:${personalData.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setStatusMessage({
        type: 'success',
        text: 'Your email draft is prepared! Feel free to send it directly.',
      });
      setFormData({
        name: '',
        email: '',
        need: contactSection.needOptions[0],
        subject: contactSection.needOptions[0],
        message: '',
      });
    }, 400);
  };

  const hasInstagram = personalData.instagram && !personalData.instagram.startsWith('TODO_');

  const contactChannels = [
    {
      label: 'Direct Email',
      value: personalData.email,
      icon: 'bi-envelope-at-fill',
      action: copyEmail,
      isCopy: true,
    },
    {
      label: 'Telegram',
      value: '@ashe1426',
      icon: 'bi-telegram',
      href: personalData.telegram,
    },
    {
      label: 'WhatsApp',
      value: personalData.phone,
      icon: 'bi-whatsapp',
      href: personalData.whatsapp,
    },
    {
      label: 'Instagram',
      value: hasInstagram ? 'View Instagram' : personalData.instagram,
      icon: 'bi-instagram',
      href: hasInstagram ? personalData.instagram : null,
    },
    {
      label: 'LinkedIn',
      value: personalData.name,
      icon: 'bi-linkedin',
      href: personalData.linkedin,
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-canvas relative">
      <div className="container-site">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="section-label text-marketing">
            <b className="text-white">{contactSection.number}</b> &middot; {contactSection.label}
          </span>
          <h2 className="section-title max-w-2xl">
            {contactSection.heading}
          </h2>
          <p className="section-intro">
            {contactSection.intro}
          </p>
        </motion.div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Channels & Audit CTA Left Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* Free 15-min Audit CTA */}
            <div className="p-5 rounded-2xl bg-[var(--accent-marketing)]/10 border border-[var(--accent-marketing)]/35">
              <div className="flex items-center gap-2 text-marketing font-mono text-xs uppercase tracking-wider font-semibold mb-1.5">
                <i className="bi bi-lightning-charge-fill" aria-hidden="true"></i>
                <span>{contactSection.auditCtaTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                {contactSection.auditCtaDescription}
              </p>
              <button
                type="button"
                onClick={handleAuditCta}
                className="btn btn-marketing w-full text-xs sm:text-sm py-2.5"
              >
                {contactSection.auditCtaButton}
              </button>
            </div>

            <div className="bg-[#0e1538] rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-sm">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-5">
                {contactSection.channelsHeading}
              </h3>

              <div className="space-y-3">
                {contactChannels.map((channel, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#0a0f28]/60 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.04] text-marketing border border-slate-800 flex items-center justify-center shrink-0">
                        <i className={`bi ${channel.icon} text-base`} aria-hidden="true"></i>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                          {channel.label}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-slate-200 truncate block">
                          {channel.value}
                        </span>
                      </div>
                    </div>

                    {channel.isCopy ? (
                      <button
                        type="button"
                        onClick={channel.action}
                        className="text-xs font-mono font-medium text-marketing hover:underline shrink-0"
                      >
                        {copied ? (
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <i className="bi bi-check-lg" aria-hidden="true"></i> Copied
                          </span>
                        ) : (
                          'Copy'
                        )}
                      </button>
                    ) : channel.href ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono font-medium text-marketing hover:underline shrink-0"
                      >
                        Open &rarr;
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-amber-300/80 shrink-0">
                        Pending
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Availability Badge */}
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3">
              <span className="status-dot shrink-0" />
              <div className="text-xs text-slate-300">
                <span className="font-semibold text-white">{contactSection.availabilityPrefix}</span>{' '}
                {contactSection.availabilityText}
              </div>
            </div>
          </div>

          {/* Interactive Form Right Column */}
          <div className="lg:col-span-7 bg-[#0e1538] rounded-2xl p-6 sm:p-8 border border-[var(--accent-marketing)]/30 shadow-sm">
            <h3 className="font-display text-xl font-bold text-white mb-2">
              {contactSection.formHeading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              {contactSection.formSubheading}
            </p>

            {statusMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
                <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* What do you need? Selector */}
              <div>
                <span className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">
                  What do you need?
                </span>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="What do you need?">
                  {contactSection.needOptions.map((option) => {
                    const isSelected = formData.need === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectNeed(option)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                          isSelected
                            ? 'bg-[var(--accent-marketing)]/20 border-[var(--accent-marketing)] text-white'
                            : 'bg-[#0a0f28]/80 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Johnson"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a0f28]/80 border border-slate-800 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-marketing)] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a0f28]/80 border border-slate-800 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-marketing)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Social media management"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a0f28]/80 border border-slate-800 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-marketing)] transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
                  Project Details / Message *
                </label>
                <textarea
                  ref={messageInputRef}
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your brand goals, channels, or product scope..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a0f28]/80 border border-slate-800 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[var(--accent-marketing)] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-marketing w-full py-3 text-sm font-semibold"
              >
                {isSubmitting ? (
                  <span>Preparing...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <i className="bi bi-send-fill text-xs" aria-hidden="true"></i>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
