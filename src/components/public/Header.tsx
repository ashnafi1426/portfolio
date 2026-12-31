'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from '@/context/ThemeContext';

type HeaderProps = {
  cvUrl?: string | null;
};

export function Header({ cvUrl }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { currentTheme, selectTheme, themes } = useTheme();
  const themeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const sections = ['home', 'about', 'projects', 'skills', 'process', 'services', 'contact'];
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeOpen(false);
      }
    };
    if (isThemeOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isThemeOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Work' },
    { id: 'skills', label: 'Stack' },
    { id: 'process', label: 'Process' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-[#0a0e27]/95 backdrop-blur-md border-b border-slate-800/80 shadow-md'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className="container-site flex items-center justify-between h-16 sm:h-20"
      >
        <button
          onClick={() => scrollToSection('home')}
          className="inline-flex items-center rounded-xl bg-white/95 px-3 py-1.5 border border-white/15 shadow-sm hover:bg-white transition-all focus:outline-none shrink-0"
          aria-label="Ashenafi Sileshi, home"
        >
          <Image
            src="/images/brand-logo.png"
            alt="Ashenafi Sileshi"
            width={624}
            height={136}
            unoptimized
            className="h-7 sm:h-8 w-auto block object-contain"
            priority
          />
        </button>

        <div className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-[0.9375rem] font-medium transition-colors focus:outline-none ${
                activeSection === link.id
                  ? 'text-white font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 relative" ref={themeMenuRef}>
          <div className="relative">
            <button
              onClick={() => setIsThemeOpen(!isThemeOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Choose theme"
              title="Color theme"
            >
              <i className="bi bi-palette text-base"></i>
            </button>
            {isThemeOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl bg-[#0e1538] border border-slate-800 shadow-2xl p-2 z-50">
                <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  Theme
                </div>
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      selectTheme(t.id);
                      setIsThemeOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                      currentTheme === t.id
                        ? 'bg-white/10 text-white font-semibold'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span>{t.name}</span>
                    <span
                      className="w-3 h-3 rounded-full border border-white/20"
                      style={{ backgroundColor: t.dot }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {cvUrl && (
            <a
              href={cvUrl}
              download="Ashenafi_Sileshi_CV.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-medium text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 bg-white/[0.03] transition-colors"
            >
              <i className="bi bi-file-earmark-arrow-down text-accent"></i>
              <span>CV</span>
            </a>
          )}

          <Link
            href="/admin"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-slate-400 hover:text-white border border-slate-800/80 hover:border-slate-700 transition-colors"
          >
            <i className="bi bi-shield-lock"></i>
            <span>Admin</span>
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
            aria-label="Toggle navigation menu"
          >
            <i className={`bi ${isMobileMenuOpen ? 'bi-x-lg' : 'bi-list'} text-xl`}></i>
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0e27]/98 border-b border-slate-800 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-800 flex items-center gap-3">
            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost text-xs py-2 flex-1"
              >
                Download CV
              </a>
            )}
            <Link href="/admin" className="btn btn-primary text-xs py-2 flex-1">
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
