'use client';

import Image from 'next/image';

type FooterProps = {
  name: string;
  footerText: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  telegramUrl: string | null;
};

export function Footer({ name, footerText, githubUrl, linkedinUrl, telegramUrl }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#projects' },
    { label: 'Stack', href: '#skills' },
    { label: 'Process', href: '#process' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-slate-800/80 bg-[#070b1e] py-12 transition-colors">
      <div className="container-site">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/60">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center rounded-xl bg-white/95 px-3 py-1.5 border border-white/15 shadow-sm">
              <Image
                src="/images/brand-logo.png"
                alt="Ashenafi Sileshi"
                width={624}
                height={136}
                unoptimized
                className="h-7 sm:h-8 w-auto block object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-2.5 max-w-sm">{footerText}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs sm:text-sm font-medium text-slate-400">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm"
                aria-label="GitHub profile"
              >
                <i className="bi bi-github"></i>
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm"
                aria-label="LinkedIn profile"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            )}
            {telegramUrl && (
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm"
                aria-label="Telegram chat"
              >
                <i className="bi bi-telegram"></i>
              </a>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} {name}. All rights reserved.
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 hover:text-white transition-colors font-mono text-[11px] uppercase tracking-wider"
          >
            <span>Back to top</span>
            <i className="bi bi-arrow-up text-[#ff5a36]"></i>
          </button>
        </div>
      </div>
    </footer>
  );
}
