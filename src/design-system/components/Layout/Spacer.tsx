'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';

export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  axis?: 'horizontal' | 'vertical';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  asChild?: boolean;
}

const sizeMap = {
  xs: {
    horizontal: 'w-[var(--ds-spacing-1)]',
    vertical: 'h-[var(--ds-spacing-1)]',
  },
  sm: {
    horizontal: 'w-[var(--ds-spacing-2)]',
    vertical: 'h-[var(--ds-spacing-2)]',
  },
  md: {
    horizontal: 'w-[var(--ds-spacing-4)]',
    vertical: 'h-[var(--ds-spacing-4)]',
  },
  lg: {
    horizontal: 'w-[var(--ds-spacing-6)]',
    vertical: 'h-[var(--ds-spacing-6)]',
  },
  xl: {
    horizontal: 'w-[var(--ds-spacing-8)]',
    vertical: 'h-[var(--ds-spacing-8)]',
  },
};

/**
 * Spacer component.
 * Renders empty space blocks or spans representing spacing variables.
 */
export const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  (
    {
      className,
      axis = 'vertical',
      size = 'md',
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Tag = asChild ? Slot : 'div';
    return (
      <Tag
        ref={ref}
        className={cn(
          'shrink-0 select-none pointer-events-none',
          axis === 'horizontal' ? 'inline-block' : 'block',
          sizeMap[size][axis],
          className
        )}
        {...props}
      />
    );
  }
);

Spacer.displayName = 'Spacer';
