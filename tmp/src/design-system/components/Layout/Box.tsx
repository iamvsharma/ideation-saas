'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../utils/cn';
import { BoxComponent } from '../../contracts/box.contract';
import { getBoxClasses } from './utils';

/**
 * BoxRender function with simple types to satisfy React.forwardRef signature constraints.
 */
const BoxRender = (
  {
    as,
    asChild,
    className,
    // Spacing Props
    p,
    px,
    py,
    pt,
    pr,
    pb,
    pl,
    m,
    mx,
    my,
    mt,
    mr,
    mb,
    ml,
    // Colors
    bg,
    color,
    // Visuals
    rounded,
    shadow,
    border,
    zIndex,
    // Layouts
    display,
    flexDirection,
    alignItems,
    justifyContent,
    flexWrap,
    gridTemplateColumns,
    gap,
    // Debugging
    debug,
    ...props
  }: any,
  ref: React.ForwardedRef<any>
) => {
  // Determine target render tag: Slot for asChild delegation, custom 'as' tag, or default 'div'
  const Tag = asChild ? Slot : as || 'div';

  // Memoize styling resolution to optimize rendering paths and avoid runtime overhead
  const resolvedStyles = React.useMemo(
    () =>
      getBoxClasses({
        p,
        px,
        py,
        pt,
        pr,
        pb,
        pl,
        m,
        mx,
        my,
        mt,
        mr,
        mb,
        ml,
        bg,
        color,
        rounded,
        shadow,
        border,
        zIndex,
        display,
        flexDirection,
        alignItems,
        justifyContent,
        flexWrap,
        gridTemplateColumns,
        gap,
        debug,
      }),
    [
      p,
      px,
      py,
      pt,
      pr,
      pb,
      pl,
      m,
      mx,
      my,
      mt,
      mr,
      mb,
      ml,
      bg,
      color,
      rounded,
      shadow,
      border,
      zIndex,
      display,
      flexDirection,
      alignItems,
      justifyContent,
      flexWrap,
      gridTemplateColumns,
      gap,
      debug,
    ]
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
 * Box component.
 * Fundamental design system layout primitive.
 * Supports tag polymorphism (as), slot delegation (asChild), responsive style props, and full design token mapping.
 */
export const Box = React.forwardRef(BoxRender) as unknown as BoxComponent;

(Box as any).displayName = 'Box';
