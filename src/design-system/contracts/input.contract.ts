import { cva } from 'class-variance-authority';

/**
 * Input Component Contract (Design API).
 * Defines base text field borders, dimensions, validation focus states, and disabled behaviors.
 * Uses semantic design tokens only.
 */
export const inputContract = cva(
  'w-full bg-[var(--color-bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] rounded-[var(--border-radius-interactive)] transition-all duration-[var(--motion-fast)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--action-primary)]/40 disabled:opacity-50 disabled:bg-[var(--color-bg-secondary)] disabled:cursor-not-allowed',
  {
    variants: {
      size: {
        sm: 'px-3 py-1.5 text-[var(--text-caption-size)]',
        md: 'px-4 py-2.5 text-[var(--text-body-size)]',
        lg: 'px-5 py-3.5 text-[var(--text-heading-size)]',
      },
      state: {
        default: 'border-[var(--border-default)] focus:border-[var(--action-primary)]',
        success: 'border-[var(--state-success)] focus:ring-[var(--state-success)]/40',
        error: 'border-[var(--state-error)] focus:ring-[var(--state-error)]/40',
      },
    },
    defaultVariants: {
      size: 'md',
      state: 'default',
    },
  }
);

export type InputVariants = typeof inputContract;
