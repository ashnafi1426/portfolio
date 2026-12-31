'use client';

import Image from 'next/image';
import Link from 'next/link';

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
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#projects' },
    { label: 'Stack', href: '#skills' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#09090b] py-12 transition-colors">
      <div className="container-site">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800/60">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center">
              <Image
                src="/images/brand-logo.png"
                alt="Ashenafi Sileshi"
                width={624}
                height={136}
                unoptimized
                className="h-7 sm:h-8 w-auto block dark:hidden object-contain"
              />
              <Image
                src="/images/brand-logo-dark.png"
                alt="Ashenafi Sileshi"
                width={624}
                height={136}
                unoptimized
                className="h-7 sm:h-8 w-auto hidden dark:block object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2.5 max-w-sm">
              {footerText}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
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
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-accent transition-all text-sm"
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
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-accent transition-all text-sm"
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
                className="w-9 h-9 rounded-xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-accent transition-all text-sm"
                aria-label="Telegram chat"
              >
                <i className="bi bi-telegram"></i>
              </a>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            &copy; {currentYear} {name}. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-zinc-950 dark:hover:text-white transition-colors"
            >
              Terms
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors font-mono text-[11px] uppercase tracking-wider"
            >
              <span>Back to top</span>
              <i className="bi bi-arrow-up text-accent"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
