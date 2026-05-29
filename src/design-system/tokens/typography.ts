/**
 * Raw, primitive typography tokens.
 * Dictates text scales and fonts.
 */
export const typography = {
  fonts: {
    sans: 'var(--font-inter), system-ui, sans-serif',
    mono: 'var(--font-geist-mono), monospace',
  },
  sizes: {
    '50': '0.625rem',   // 10px
    '100': '0.75rem',   // 12px
    '200': '0.875rem',  // 14px
    '300': '1rem',      // 16px - base
    '400': '1.125rem',  // 18px
    '500': '1.25rem',   // 20px
    '600': '1.5rem',    // 24px
    '700': '1.875rem',  // 30px
    '800': '2.25rem',   // 36px
    '900': '3rem',      // 48px
    '1000': '3.75rem',  // 60px
    '1100': '4.5rem',   // 72px
  },
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    black: '900',
    // Maintain legacy keys for backwards compatibility during transition
    normal: '400',
  },
  lineHeights: {
    none: '1',
    tight: '1.2',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
} as const;

