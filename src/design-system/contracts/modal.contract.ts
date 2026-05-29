import { cva } from 'class-variance-authority';

/**
 * Modal Overlay Contract (Design API).
 * Controls backdrop blur, fade transitions, and positioning using semantic motion and color tokens.
 */
export const modalOverlayContract = cva(
  'fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-[var(--motion-normal)] z-[50]'
);

/**
 * Modal Content Container Contract (Design API).
 * Controls dimensions, borders, and entry/exit animation timings.
 */
export const modalContentContract = cva(
  'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-[var(--color-bg-surface)] border border-[var(--border-default)] p-[var(--spacing-container)] shadow-[var(--elevation-modal)] rounded-[var(--border-radius-default)] focus:outline-none transition-all duration-[var(--motion-normal)] z-[60]',
  {
    variants: {
      size: {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);
