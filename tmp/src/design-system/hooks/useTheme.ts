import { createContext, useContext } from 'react';
import { type Theme } from '../themes';
export type { Theme };

export interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Custom hook to read and manipulate the current active design theme.
 * Must be executed within a ThemeProvider wrapper.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
