export const THEMES = ['light', 'dark', 'brandA', 'brandB'] as const;
export type Theme = typeof THEMES[number];

export interface ThemeConfig {
  id: Theme;
  name: string;
  description: string;
}

export const themeConfigurations: Record<Theme, ThemeConfig> = {
  light: {
    id: 'light',
    name: 'Light Mode',
    description: 'Clean default light palette (Apple-esque)',
  },
  dark: {
    id: 'dark',
    name: 'Dark Mode',
    description: 'Deep cosmic dark palette',
  },
  brandA: {
    id: 'brandA',
    name: 'Brand A (Teal)',
    description: 'Corporate corporate teal variation',
  },
  brandB: {
    id: 'brandB',
    name: 'Brand B (Indigo)',
    description: 'Premium indigo classic variation',
  },
};
