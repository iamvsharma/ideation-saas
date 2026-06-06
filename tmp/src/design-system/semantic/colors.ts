import { colors } from '../tokens/colors';

/**
 * Semantic Color Tokens.
 * Intent-based abstractions consumed by contracts and UI layouts.
 * Strictly maps to dynamic CSS variables.
 */
export const semanticColors = {
  background: {
    primary: 'var(--color-bg-primary)',
    secondary: 'var(--color-bg-secondary)',
    surface: 'var(--color-bg-surface)',
  },
  text: {
    primary: 'var(--text-primary)',
    secondary: 'var(--text-secondary)',
    muted: 'var(--text-muted)',
  },
  border: {
    default: 'var(--border-default)',
    subtle: 'var(--border-subtle)',
  },
  action: {
    primary: 'var(--action-primary)',
    secondary: 'var(--action-secondary)',
    danger: 'var(--action-danger)',
  },
  state: {
    success: 'var(--state-success)',
    warning: 'var(--state-warning)',
    error: 'var(--state-error)',
  },
} as const;

/**
 * Raw values mapped to primitive tokens for light/dark themes.
 * Zero raw hex values.
 */
export const colorThemeMappings = {
  light: {
    '--color-bg-primary': 'var(--ds-bg-app)',
    '--color-bg-secondary': colors.neutral[100],
    '--color-bg-surface': 'var(--ds-bg-surface)',
    '--text-primary': 'var(--ds-text-primary)',
    '--text-secondary': colors.neutral[700],
    '--text-muted': 'var(--ds-text-muted)',
    '--border-default': 'var(--ds-border-subtle)',
    '--border-subtle': colors.neutral[100],
    '--action-primary': 'var(--ds-bg-primary)',
    '--action-secondary': colors.neutral[100],
    '--action-danger': colors.rose[600],
    '--state-success': colors.emerald[600],
    '--state-warning': colors.amber[600],
    '--state-error': colors.rose[600],

    // Expose ds- variables as derived from primitive tokens
    '--ds-bg-app': colors.neutral[50],           // #f4f4f5
    '--ds-bg-surface': colors.base.white,        // #ffffff
    '--ds-bg-primary': colors.purple[600],       // #7c3aed
    '--ds-bg-primary-hover': colors.purple[700], // #6d28d9
    '--ds-border-subtle': colors.neutral[200],   // #e4e4e7
    '--ds-text-primary': colors.neutral[900],     // #18181b
    '--ds-text-muted': colors.neutral[500],       // #71717a
    '--ds-color-primary': colors.purple[600],
    '--ds-color-primary-hover': colors.purple[700],
    '--ds-bg-accent-purple': colors.purple[50],  // #f5f3ff
    '--ds-status-success-bg': colors.emerald[50],
    '--ds-status-success-text': colors.emerald[600],
    '--ds-status-warning-bg': colors.amber[50],
    '--ds-status-warning-text': colors.amber[600],
    '--ds-status-danger-bg': colors.rose[50],
    '--ds-status-danger-text': colors.rose[600],
    '--ds-status-info-bg': colors.blue[50],
    '--ds-status-info-text': colors.blue[600],
  },
  dark: {
    '--color-bg-primary': 'var(--ds-bg-app)',
    '--color-bg-secondary': colors.neutral[900],
    '--color-bg-surface': 'var(--ds-bg-surface)',
    '--text-primary': 'var(--ds-text-primary)',
    '--text-secondary': colors.neutral[300],
    '--text-muted': 'var(--ds-text-muted)',
    '--border-default': 'var(--ds-border-subtle)',
    '--border-subtle': colors.neutral[800],
    '--action-primary': 'var(--ds-bg-primary)',
    '--action-secondary': colors.neutral[800],
    '--action-danger': colors.rose[500],
    '--state-success': colors.emerald[500],
    '--state-warning': colors.amber[500],
    '--state-error': colors.rose[500],

    // Expose ds- variables as derived from primitive tokens
    '--ds-bg-app': colors.neutral[950],           // #09090b
    '--ds-bg-surface': colors.neutral[900],       // #18181b
    '--ds-bg-primary': colors.purple[600],       // #7c3aed
    '--ds-bg-primary-hover': colors.purple[500], // #8b5cf6
    '--ds-border-subtle': colors.neutral[800],   // #27272a
    '--ds-text-primary': colors.neutral[50],      // #fafafa
    '--ds-text-muted': colors.neutral[400],       // #a1a1aa
    '--ds-color-primary': colors.purple[500],
    '--ds-color-primary-hover': colors.purple[600],
    '--ds-bg-accent-purple': colors.neutral[800],
    '--ds-status-success-bg': 'rgba(16, 185, 129, 0.1)',
    '--ds-status-success-text': colors.emerald[500],
    '--ds-status-warning-bg': 'rgba(245, 158, 11, 0.1)',
    '--ds-status-warning-text': colors.amber[500],
    '--ds-status-danger-bg': 'rgba(244, 63, 94, 0.1)',
    '--ds-status-danger-text': colors.rose[500],
    '--ds-status-info-bg': 'rgba(59, 130, 246, 0.1)',
    '--ds-status-info-text': colors.blue[500],
  },
} as const;
