import React from 'react';
import { Responsive, PolymorphicRef, BoxOwnProps, SpacingToken } from './box.contract';

// Flex direction shorthand values
export type FlexDirectionVal = 'row' | 'column' | 'row-reverse' | 'column-reverse';

// Flex alignment (align-items) shorthand values
export type FlexAlignVal = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

// Flex justify (justify-content) shorthand values
export type FlexJustifyVal = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

// Flex wrap (flex-wrap) shorthand values
export type FlexWrapVal = 'nowrap' | 'wrap' | 'wrap-reverse';

// Flex-specific styling shorthand props
export interface FlexStyleProps {
  direction?: Responsive<FlexDirectionVal>;
  align?: Responsive<FlexAlignVal>;
  justify?: Responsive<FlexJustifyVal>;
  wrap?: Responsive<FlexWrapVal>;
  gap?: Responsive<SpacingToken>;
  inline?: boolean;
}

// Extends BoxProps, omitting the raw flex layout parameters that we map via ergonomic shorthands
export type FlexOwnProps<E extends React.ElementType = 'div'> = Omit<
  BoxOwnProps<E>,
  'display' | 'flexDirection' | 'alignItems' | 'justifyContent' | 'flexWrap' | 'gap'
> &
  FlexStyleProps;

// Generic polymorphic type combining own props with standard HTML attributes of the element
export type FlexProps<E extends React.ElementType = 'div'> = FlexOwnProps<E> &
  Omit<React.ComponentPropsWithoutRef<E>, keyof FlexOwnProps<E>>;

// Type-safe Flex component interface definition
export type FlexComponent = <E extends React.ElementType = 'div'>(
  props: FlexProps<E> & { ref?: PolymorphicRef<E> }
) => React.ReactElement | null;
