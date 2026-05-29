import { cva } from 'class-variance-authority';

/**
 * Card Component Contract (Design API).
 * Defines content panels, elevation shadow steps, borders, and margins using semantic design tokens.
 */
export const cardContract = cva(
  'text-[var(--text-primary)] transition-all duration-[var(--motion-normal)] overflow-hidden',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-bg-surface)] border border-[var(--border-default)] shadow-[var(--elevation-surface)] hover:shadow-[var(--elevation-overlay)]',
        flat: 'border border-transparent bg-[var(--color-bg-secondary)]',
        outline: 'bg-[var(--color-bg-surface)] border border-[var(--border-default)]',
        accent: 'bg-[var(--color-bg-surface)] border-l-4 border-l-[var(--action-primary)] border border-[var(--border-default)] shadow-[var(--elevation-surface)]',
        primary: 'bg-[var(--action-primary)]/10 border border-[var(--action-primary)]/20 hover:shadow-[var(--elevation-surface)]',
        success: 'bg-[var(--state-success)]/10 border border-[var(--state-success)]/20 hover:shadow-[var(--elevation-surface)]',
        warning: 'bg-[var(--state-warning)]/10 border border-[var(--state-warning)]/20 hover:shadow-[var(--elevation-surface)]',
        danger: 'bg-[var(--state-error)]/10 border border-[var(--state-error)]/20 hover:shadow-[var(--elevation-surface)]',
        info: 'bg-[var(--color-bg-secondary)] border border-[var(--border-default)] hover:shadow-[var(--elevation-surface)]',
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-[var(--ds-radius-sm)]',     // 8px
        md: 'rounded-[var(--ds-radius-md)]',     // 12px
        lg: 'rounded-[var(--ds-radius-lg)]',     // 16px
        interactive: 'rounded-[var(--border-radius-interactive)]',
        default: 'rounded-[var(--border-radius-default)]',
      },
      padding: {
        none: 'p-0',
        xs: 'p-[var(--ds-spacing-2)]',           // 8px
        sm: 'p-[var(--ds-spacing-4)]',           // 16px
        md: 'p-[var(--ds-spacing-6)]',           // 24px
        lg: 'p-[var(--ds-spacing-8)]',           // 32px
        componentGap: 'p-[var(--spacing-component-gap)]',
        container: 'p-[var(--spacing-container)]',
        section: 'p-[var(--spacing-section)]',
      },
    },
    defaultVariants: {
      variant: 'default',
      radius: 'md',
      padding: 'none',
    },
  }
);

export type CardVariants = typeof cardContract;

export const cardHeaderContract = cva('flex flex-col space-y-1.5', {
  variants: {
    padding: {
      none: 'p-0',
      sm: 'p-[var(--ds-spacing-4)]',
      md: 'p-[var(--ds-spacing-6)]',
      lg: 'p-[var(--ds-spacing-8)]',
    },
  },
  defaultVariants: {
    padding: 'md',
  },
});

export const cardTitleContract = cva('text-lg font-bold leading-none tracking-tight text-[var(--text-primary)]');
export const cardDescriptionContract = cva('text-sm text-[var(--text-muted)]');

export const cardContentContract = cva('', {
  variants: {
    padding: {
      none: 'p-0',
      sm: 'p-[var(--ds-spacing-4)] pt-0',
      md: 'p-[var(--ds-spacing-6)] pt-0',
      lg: 'p-[var(--ds-spacing-8)] pt-0',
    },
  },
  defaultVariants: {
    padding: 'md',
  },
});

export const cardFooterContract = cva('flex items-center', {
  variants: {
    padding: {
      none: 'p-0',
      sm: 'p-[var(--ds-spacing-4)] pt-0',
      md: 'p-[var(--ds-spacing-6)] pt-0',
      lg: 'p-[var(--ds-spacing-8)] pt-0',
    },
  },
  defaultVariants: {
    padding: 'md',
  },
});

