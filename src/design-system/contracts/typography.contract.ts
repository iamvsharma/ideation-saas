import { cva } from 'class-variance-authority';

/**
 * Typography Component Contract (Design API).
 * Encapsulates heading configurations, body text limits, and label scales.
 * Strictly consumes semantic typography token properties.
 */
export const typographyContract = cva(
  'font-sans text-[length:var(--text-body-size)] font-[var(--text-body-weight)] leading-[var(--text-body-line-height)] text-[var(--text-primary)]',
  {
    variants: {
      variant: {
        heading: 'text-[length:var(--text-heading-size)] font-[var(--text-heading-weight)] leading-[var(--text-heading-line-height)] tracking-tight',
        body: 'text-[length:var(--text-body-size)] font-[var(--text-body-weight)] leading-[var(--text-body-line-height)]',
        caption: 'text-[length:var(--text-caption-size)] font-[var(--text-caption-weight)] leading-[var(--text-caption-line-height)] text-[var(--text-muted)]',
        label: 'text-[length:var(--text-label-size)] font-[var(--text-label-weight)] leading-[var(--text-label-line-height)] tracking-widest uppercase',
        h1: 'text-[length:var(--text-h1-size)] font-[var(--text-h1-weight)] leading-[var(--text-h1-line-height)] tracking-tight',
        h2: 'text-[length:var(--text-h2-size)] font-[var(--text-h2-weight)] leading-[var(--text-h2-line-height)] tracking-tight',
        h3: 'text-[length:var(--text-h3-size)] font-[var(--text-h3-weight)] leading-[var(--text-h3-line-height)] tracking-tight',
        h4: 'text-[length:var(--text-h4-size)] font-[var(--text-h4-weight)] leading-[var(--text-h4-line-height)] snug',
        h5: 'text-[length:var(--text-h5-size)] font-[var(--text-h5-weight)] leading-[var(--text-h5-line-height)] snug',
        h6: 'text-[length:var(--text-h6-size)] font-[var(--text-h6-weight)] leading-[var(--text-h6-line-height)] snug',
        code: 'font-mono text-sm bg-[var(--color-bg-secondary)] px-1.5 py-0.5 rounded-[var(--border-radius-interactive)] border border-[var(--border-default)] text-purple-650 dark:text-purple-400 font-semibold break-all',
        pre: 'font-mono text-sm bg-[var(--color-bg-secondary)] p-4 rounded-[var(--border-radius-default)] border border-[var(--border-default)] overflow-x-auto text-[var(--text-primary)] block',
      },
    },
    defaultVariants: {
      variant: 'body',
    },
  }
);

export type TypographyVariants = typeof typographyContract;

