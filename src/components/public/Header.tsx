'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ArrowUpRight, Menu, X, FileDown, Sun, Moon, Globe } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useLanguage } from '@/context/LanguageContext';
import { toServiceSlug } from '@/lib/slug';

type HeaderProps = {
  cvUrl?: string | null;
  phone?: string | null;
  services?: Array<{ id: string; title: string }>;
};

export function Header({ cvUrl, phone, services = [] }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const servicesRef = useRef<HTMLDivElement>(null);
  const { mode, toggleMode } = useTheme();
  const { locale, toggleLocale } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['home', 'about', 'services', 'why-us', 'process', 'projects', 'contact'];
      const scrollPos = window.scrollY + 180;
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
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    if (isServicesOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isServicesOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      if (sectionId.startsWith('service-')) {
        element.classList.add('ring-2', 'ring-[#00a24b]');
        setTimeout(() => element.classList.remove('ring-2', 'ring-[#00a24b]'), 1600);
      }
    } else {
      window.location.href = `/#${sectionId}`;
    }
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-white/95 dark:bg-[#09090b]/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 shadow-sm'
          : 'bg-white/90 dark:bg-[#09090b]/90 backdrop-blur-sm border-b border-zinc-200/70 dark:border-zinc-900'
      }`}
    >
      <nav
        aria-label="Main Navigation"
        className="container-site flex items-center justify-between h-16"
      >
        <button
          onClick={() => scrollToSection('home')}
          className="inline-flex items-center py-1 transition-opacity hover:opacity-90 focus:outline-none shrink-0"
          aria-label="Ashenafi Sileshi, home"
        >
          <Image
            src="/images/brand-logo.png"
            alt="Ashenafi Sileshi"
            width={624}
            height={136}
            unoptimized
            className="h-7 sm:h-8 w-auto block dark:hidden object-contain"
            priority
          />
          <Image
            src="/images/brand-logo-dark.png"
            alt="Ashenafi Sileshi"
            width={624}
            height={136}
            unoptimized
            className="h-7 sm:h-8 w-auto hidden dark:block object-contain"
            priority
          />
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          <button
            onClick={() => scrollToSection('home')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeSection === 'home'
                ? 'text-accent border-accent font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 border-transparent hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeSection === 'about'
                ? 'text-accent border-accent font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 border-transparent hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            About
          </button>

          {/* Services Dropdown */}
          <div
            className="relative"
            ref={servicesRef}
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className={`inline-flex items-center gap-1 text-sm font-medium pb-1 border-b-2 transition-colors ${
                activeSection === 'services'
                  ? 'text-accent border-accent font-semibold'
                  : 'text-zinc-700 dark:text-zinc-300 border-transparent hover:text-zinc-950 dark:hover:text-white'
              }`}
              aria-expanded={isServicesOpen}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {isServicesOpen && (
              <div className="absolute left-0 top-full pt-3 w-72 z-50">
                <div className="bg-[#111113] border border-zinc-800 shadow-2xl py-2 rounded-b-xl">
                  <button
                    onClick={() => scrollToSection('services')}
                    className="w-full text-left px-5 py-2.5 text-sm font-semibold text-accent hover:bg-white/5 transition-colors"
                  >
                    All Services
                  </button>
                  {services.map((s) => (
                    <Link
                      key={s.id}
                      href={`/services/${toServiceSlug(s.title)}`}
                      onClick={() => setIsServicesOpen(false)}
                      className="block w-full text-left px-5 py-2.5 text-sm text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => scrollToSection('projects')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeSection === 'projects'
                ? 'text-accent border-accent font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 border-transparent hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            Work
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeSection === 'skills'
                ? 'text-accent border-accent font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 border-transparent hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            Stack
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
              activeSection === 'contact'
                ? 'text-accent border-accent font-semibold'
                : 'text-zinc-700 dark:text-zinc-300 border-transparent hover:text-zinc-950 dark:hover:text-white'
            }`}
          >
            Contact
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {phone && (
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="hidden xl:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent hover:bg-[#008a3f] text-white text-xs font-mono font-semibold shadow-sm transition-all"
            >
              <span>{phone}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {/* English / Amharic Toggle */}
          <button
            onClick={toggleLocale}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] text-xs font-mono text-zinc-700 dark:text-zinc-300 hover:border-accent hover:text-accent transition-colors"
            aria-label="Switch language between English and Amharic"
            title="English / አማርኛ"
          >
            <Globe className="w-3.5 h-3.5 text-accent" />
            <span>{locale === 'en' ? 'EN' : 'አማ'}</span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleMode}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 hover:border-accent hover:text-accent transition-colors"
            aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {mode === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {cvUrl && (
            <a
              href={cvUrl}
              download="Ashenafi_Sileshi_CV.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 hover:border-accent bg-zinc-50 dark:bg-[#111113] transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-accent" />
              <span>CV</span>
            </a>
          )}

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide-in Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#09090b] border-b border-zinc-200 dark:border-zinc-800 px-4 py-4 space-y-1.5">
          {[
            { id: 'home', label: 'Home' },
            { id: 'about', label: 'About' },
            { id: 'services', label: 'Services' },
            { id: 'projects', label: 'Work' },
            { id: 'skills', label: 'Stack' },
            { id: 'contact', label: 'Contact' },
          ].map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5"
            >
              {link.label}
            </button>
          ))}
          {cvUrl && (
            <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
              <a
                href={cvUrl}
                download="Ashenafi_Sileshi_CV.jpg"
                className="btn btn-primary text-xs py-2 flex-1"
              >
                Download CV
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
