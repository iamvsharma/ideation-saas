'use client';

import React from 'react';
import { Box } from './Box';
import { FlexComponent } from '../../contracts/flex.contract';
import { Responsive } from '../../contracts/box.contract';

/**
 * Helper utility to translate responsive token properties dynamically.
 */
function mapResponsiveVal<T, U>(
  val: Responsive<T> | undefined,
  mapFn: (v: T) => U
): Responsive<U> | undefined {
  if (val === undefined) return undefined;
  if (typeof val === 'object' && val !== null) {
    const result: Partial<Record<any, U>> = {};
    for (const key of Object.keys(val)) {
      result[key] = mapFn((val as any)[key]);
    }
    return result as Responsive<U>;
  }
  return mapFn(val);
}

/**
 * FlexRender function with simple types to satisfy React.forwardRef signature constraints.
 */
const FlexRender = (
  {
    as,
    asChild,
    direction,
    align,
    justify,
    wrap,
    gap,
    inline = false,
    ...props
  }: any,
  ref: React.ForwardedRef<any>
) => {
  // Translate ergonomic flex direction values to Box-compatible Tailwind flex directions
  // e.g. "column" -> "col" and "column-reverse" -> "col-reverse"
  const mappedDirection = React.useMemo(() => {
    return mapResponsiveVal(direction, (d) => {
      if (d === 'column') return 'col';
      if (d === 'column-reverse') return 'col-reverse';
      return d;
    });
  }, [direction]);

  return (
    <Box
      ref={ref}
      as={as}
      asChild={asChild}
      display={inline ? 'inline-flex' : 'flex'}
      flexDirection={mappedDirection}
      alignItems={align}
      justifyContent={justify}
      flexWrap={wrap}
      gap={gap}
      {...props}
    />
  );
};

/**
 * Flex component.
 * Polymorphic, responsive flexbox layout primitive composed directly on top of Box.
 * Exposes ergonomic shorthand properties (direction, align, justify, wrap, gap).
 */
export const Flex = React.forwardRef(FlexRender) as unknown as FlexComponent;

(Flex as any).displayName = 'Flex';
