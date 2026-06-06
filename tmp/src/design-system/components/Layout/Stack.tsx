'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  asChild?: boolean;
}

const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  baseline: 'items-baseline',
  stretch: 'items-stretch',
};

const justifyMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};

const gapMap = {
  none: 'gap-0',
  xs: 'gap-[var(--ds-spacing-1)]',
  sm: 'gap-[var(--ds-spacing-2)]',
  md: 'gap-[var(--ds-spacing-4)]',
  lg: 'gap-[var(--ds-spacing-6)]',
  xl: 'gap-[var(--ds-spacing-8)]',
};

/**
 * Stack component.
 * Vertical stacking layout wrapper (flex-col) mapping to our spacing variables.
 */
export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  (
    {
      className,
      align,
      justify,
      gap = 'md',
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
          'flex flex-col',
          align && alignMap[align],
          justify && justifyMap[justify],
          gap && gapMap[gap],
          className
        )}
        {...props}
      />
    );
  }
);

Stack.displayName = 'Stack';
