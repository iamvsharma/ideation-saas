'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'none';
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between';
  asChild?: boolean;
}

const colsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
  none: 'grid-cols-none',
};

const gapMap = {
  none: 'gap-0',
  xs: 'gap-[var(--ds-spacing-1)]',
  sm: 'gap-[var(--ds-spacing-2)]',
  md: 'gap-[var(--ds-spacing-4)]',
  lg: 'gap-[var(--ds-spacing-6)]',
  xl: 'gap-[var(--ds-spacing-8)]',
};

const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const justifyMap = {
  start: 'justify-items-start',
  center: 'justify-items-center',
  end: 'justify-items-end',
  between: 'justify-items-stretch',
};

/**
 * Grid component.
 * CSS Grid container mapping to our spacing variables.
 */
export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  (
    {
      className,
      cols = 1,
      gap,
      align,
      justify,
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
          'grid',
          colsMap[cols],
          gap && gapMap[gap],
          align && alignMap[align],
          justify && justifyMap[justify],
          className
        )}
        {...props}
      />
    );
  }
);

Grid.displayName = 'Grid';
