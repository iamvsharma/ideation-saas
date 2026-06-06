'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  asChild?: boolean;
}

/**
 * Divider component.
 * Horizontal or vertical line dividing content, mapping to semantic border tokens.
 */
export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      className,
      orientation = 'horizontal',
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Tag = asChild ? Slot : 'div';
    return (
      <Tag
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={cn(
          'bg-[var(--border-default)] shrink-0',
          orientation === 'horizontal' ? 'h-[1px] w-full' : 'w-[1px] self-stretch',
          className
        )}
        {...props}
      />
    );
  }
);

Divider.displayName = 'Divider';
