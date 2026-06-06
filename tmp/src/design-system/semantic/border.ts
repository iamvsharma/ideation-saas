import { border } from '../tokens/border';

/**
 * Semantic Border Tokens.
 * Intent-based borders (widths, radius) mapped to CSS variables.
 */
export const semanticBorder = {
  width: {
    default: 'var(--border-width-default)',
    focus: 'var(--border-width-focus)',
    error: 'var(--border-width-error)',
  },
  radius: {
    default: 'var(--border-radius-default)',
    interactive: 'var(--border-radius-interactive)',
  },
} as const;

/**
 * Maps semantic border lines and corners to primitive token dimensions.
 */
export const borderThemeMappings = {
  default: {
    '--border-width-default': border.width.xs,
    '--border-width-focus': border.width.sm,
    '--border-width-error': border.width.sm,
    '--border-radius-default': border.radius.md,
    '--border-radius-interactive': border.radius.sm,
    '--ds-radius-sm': border.radius.md,   // 8px
    '--ds-radius-md': border.radius.lg,   // 12px
    '--ds-radius-lg': border.radius.xl,   // 16px
  },
} as const;
