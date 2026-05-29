import { cva } from 'class-variance-authority';

/**
 * Dropdown Menu Content Contract (Design API).
 * Controls panel borders, surfaces, animations, and shadows.
 */
export const dropdownMenuContentContract = cva(
  'min-w-[8rem] overflow-hidden rounded-[var(--border-radius-default)] border border-[var(--border-default)] bg-[var(--color-bg-surface)] p-1 text-[var(--text-primary)] shadow-[var(--elevation-overlay)] animate-in fade-in-80 duration-[var(--motion-fast)] z-[100]'
);

/**
 * Dropdown Menu Item Contract (Design API).
 * Controls hover highlights, states, and disabled options.
 */
export const dropdownMenuItemContract = cva(
  'relative flex select-none items-center rounded-[var(--border-radius-interactive)] px-2 py-1.5 text-[var(--text-body-size)] outline-none transition-colors focus:bg-[var(--action-secondary)] focus:text-[var(--text-primary)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50 cursor-pointer'
);
