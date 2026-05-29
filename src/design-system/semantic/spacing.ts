import { spacing } from '../tokens/spacing';

/**
 * Semantic Spacing Tokens.
 * Intent-based spacing tokens for margins, padding, and flex/grid gaps.
 */
export const semanticSpacing = {
  spacing: {
    section: 'var(--spacing-section)',
    container: 'var(--spacing-container)',
    componentGap: 'var(--spacing-component-gap)',
  },
} as const;

/**
 * Maps semantic keys to relative primitive grid dimensions.
 */
export const spacingThemeMappings = {
  default: {
    '--spacing-section': spacing[12],      // 48px / 3rem
    '--spacing-container': spacing[6],     // 24px / 1.5rem
    '--spacing-component-gap': spacing[4],  // 16px / 1rem
    '--ds-spacing-1': spacing[1],           // 0.25rem / 4px
    '--ds-spacing-2': spacing[2],           // 0.5rem / 8px
    '--ds-spacing-3': spacing[3],           // 0.75rem / 12px
    '--ds-spacing-4': spacing[4],           // 1rem / 16px
    '--ds-spacing-6': spacing[6],           // 1.5rem / 24px
    '--ds-spacing-8': spacing[8],           // 2rem / 32px
  },
} as const;
