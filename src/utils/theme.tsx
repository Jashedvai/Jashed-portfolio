import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'espresso' | 'dark';

const STORAGE_KEY = 'jashed-portfolio-theme';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'espresso';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'espresso') return saved;
  } catch {
    // Ignore storage read errors in restricted frames
  }
  return 'espresso';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors in restricted frames
    }
  }, [theme]);

  const applyWithTransition = useCallback((next: ThemeMode) => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    setThemeState(next);
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 380);
  }, []);

  const toggleTheme = useCallback(() => {
    applyWithTransition(theme === 'espresso' ? 'dark' : 'espresso');
  }, [theme, applyWithTransition]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme: applyWithTransition, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
