'use client';

import React, { useState, useEffect } from 'react';
import { Theme, ThemeContext } from '../../hooks/useTheme';

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

/**
 * Hydration-safe Enterprise Theme Context Provider.
 * Binds active theme state to localStorage and dynamically injects the `data-theme` attribute.
 */
export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'saasstarter-theme',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);

  // Initialize theme from localStorage on client-side mount
  useEffect(() => {
    const savedTheme = localStorage.getItem(storageKey) as Theme | null;
    if (savedTheme) {
      setThemeState(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.setAttribute('data-theme', defaultTheme);
    }
  }, [defaultTheme, storageKey]);

  // Set theme on both state, storage, and HTML root attribute
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem(storageKey, newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
