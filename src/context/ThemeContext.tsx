'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export const themes = [
  { id: 'brand', name: 'Brand Black', canvas: '#09090b', dot: '#00a24b', accent: '#00a24b' },
  { id: 'charcoal', name: 'Charcoal Black', canvas: '#121214', dot: '#00a24b', accent: '#00a24b' },
];

type ThemeContextValue = {
  currentTheme: string;
  selectTheme: (themeId: string) => void;
  themes: typeof themes;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState('brand');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved && themes.some((t) => t.id === saved)) {
      setCurrentTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    document.documentElement.classList.add('dark');
    localStorage.setItem('portfolio-theme', currentTheme);
  }, [currentTheme]);

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        selectTheme: (id) => setCurrentTheme(id),
        themes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
