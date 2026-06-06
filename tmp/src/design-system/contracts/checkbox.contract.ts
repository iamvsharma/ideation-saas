import { cva } from 'class-variance-authority';

/**
 * Checkbox Component Contract (Design API).
 * Controls focus visible rings, checked transitions, background colors, and disabled states.
 */
export const checkboxContract = cva(
  'h-4.5 w-4.5 shrink-0 rounded-[var(--border-radius-interactive)] border border-[var(--border-default)] bg-[var(--color-bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--action-primary)]/40 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[var(--action-primary)] data-[state=checked]:border-[var(--action-primary)] data-[state=checked]:text-[var(--color-bg-surface)] transition-all duration-[var(--motion-fast)] cursor-pointer'
);

/**
 * Checkbox Checkmark Icon Indicator Contract.
 */
export const checkboxIndicatorContract = cva(
  'flex items-center justify-center text-current'
);
