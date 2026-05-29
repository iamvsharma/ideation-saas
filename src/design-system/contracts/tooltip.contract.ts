import { cva } from 'class-variance-authority';

/**
 * Tooltip Content Contract (Design API).
 * Controls dimensions, colors, margins, and borders of tooltip bubbles.
 */
export const tooltipContentContract = cva(
  'z-[110] overflow-hidden rounded-[var(--border-radius-interactive)] bg-[var(--text-primary)] px-3 py-1.5 text-[var(--text-caption-size)] text-[var(--color-bg-surface)] shadow-[var(--elevation-overlay)] animate-in fade-in-50 duration-[var(--motion-fast)]'
);
