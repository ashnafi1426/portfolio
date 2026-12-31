'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Locale = 'en' | 'am';

type LanguageContextValue = {
  locale: Locale;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-locale');
    if (saved === 'am' || saved === 'en') {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem('portfolio-locale', locale);
  }, [locale]);

  const toggleLocale = () => setLocale((prev) => (prev === 'en' ? 'am' : 'en'));

  return (
    <LanguageContext.Provider value={{ locale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}
