import { cva } from 'class-variance-authority';

/**
 * Button Component Contract (Design API).
 * Declares variant scales, sizing, and states using semantic design tokens.
 * Strictly decoupled from raw primitive values and logic.
 */
export const buttonContract = cva(
  'inline-flex items-center justify-center font-semibold transition-all duration-[var(--motion-fast)] focus:outline-none focus:ring-2 focus:ring-[var(--action-primary)]/40 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] select-none cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--action-primary)] text-[var(--color-bg-surface)] hover:opacity-90 shadow-sm',
        secondary: 'bg-[var(--action-secondary)] text-[var(--text-primary)] border border-[var(--border-default)] hover:bg-[var(--color-bg-secondary)] shadow-xs',
        outline: 'bg-transparent text-[var(--action-primary)] border border-[var(--action-primary)] hover:bg-[var(--action-secondary)]',
        ghost: 'bg-transparent text-[var(--text-primary)] hover:bg-[var(--action-secondary)]',
        danger: 'bg-[var(--action-danger)] text-[var(--color-bg-surface)] hover:opacity-90 shadow-sm',
        success: 'bg-[var(--state-success)] text-[var(--color-bg-surface)] hover:opacity-90 shadow-sm',
      },
      size: {
        sm: 'px-3 py-1.5 text-[var(--text-label-size)] rounded-[var(--border-radius-interactive)] gap-1',
        md: 'px-4 py-2 text-[var(--text-body-size)] rounded-[var(--border-radius-interactive)] gap-2',
        lg: 'px-6 py-3 text-[var(--text-heading-size)] rounded-[var(--border-radius-default)] gap-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export type ButtonVariants = typeof buttonContract;
