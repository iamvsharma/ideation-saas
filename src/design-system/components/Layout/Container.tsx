'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';
import { ContainerComponent, ContainerProps } from '../../contracts/container.contract';
import { getContainerClasses } from './containerUtils';

/**
 * ContainerRender function with simple types to satisfy React.forwardRef signature constraints.
 */
const ContainerRender = (
  {
    as,
    asChild,
    className,
    size = 'xl',
    padding = 'md',
    fluid = false,
    centerContent = false,
    debug = false,
    ...props
  }: any,
  ref: React.ForwardedRef<any>
) => {
  // Determine target render tag: Slot for asChild delegation, custom 'as' tag, or default 'div'
  const Tag = asChild ? Slot : as || 'div';

  // Memoize styling resolution to optimize rendering paths and avoid runtime overhead
  const resolvedStyles = React.useMemo(
    () =>
      getContainerClasses({
        size,
        padding,
        fluid,
        centerContent,
        debug,
      }),
    [size, padding, fluid, centerContent, debug]
  );

  return (
    <Tag
      ref={ref}
      className={cn(resolvedStyles, className)}
      {...props}
    />
  );
};

/**
 * Container component.
 * Layout constraint wrapper ensuring consistent content max-width, padding, and alignments.
 * Supports tag polymorphism (as), slot delegation (asChild), and responsive design token constraints.
 */
export const Container = React.forwardRef(ContainerRender) as unknown as ContainerComponent;

(Container as any).displayName = 'Container';
