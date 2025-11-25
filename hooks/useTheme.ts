import { useState, useEffect } from 'react';

type Theme = 'dark' | 'light' | 'system';

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      try {
        return (localStorage.getItem('theme') as Theme) || 'system';
      } catch (e) {
        // Fallback if localStorage is disabled/errored
        console.warn('LocalStorage access denied, falling back to system theme');
        return 'system';
      }
    }
    return 'system';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    const removeOldTheme = () => {
      root.classList.remove('light', 'dark');
    };

    const applyTheme = (themeToApply: 'dark' | 'light') => {
      removeOldTheme();
      root.classList.add(themeToApply);
    };

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      applyTheme(systemTheme);
    } else {
      applyTheme(theme);
    }

    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      console.warn('Could not save theme preference to localStorage');
    }
  }, [theme]);

  // Listen for system changes if in system mode
  useEffect(() => {
    if (theme !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      const root = window.document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(mediaQuery.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  return { theme, setTheme };
};