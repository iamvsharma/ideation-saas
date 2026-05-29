import { shadow } from '../tokens/shadow';

/**
 * Semantic Elevation and Depth Tokens.
 * Intent-based shadows for elevation boundaries.
 */
export const semanticElevation = {
  elevation: {
    surface: 'var(--elevation-surface)',
    overlay: 'var(--elevation-overlay)',
    modal: 'var(--elevation-modal)',
  },
} as const;

/**
 * Maps semantic depth tiers to primitive layered shadows.
 */
export const elevationThemeMappings = {
  default: {
    '--elevation-surface': shadow.sm,
    '--elevation-overlay': shadow.md,
    '--elevation-modal': shadow.lg,
  },
} as const;
