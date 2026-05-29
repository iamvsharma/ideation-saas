import React from 'react';

// Breakpoints matching Tailwind CSS configurations
export type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

// Responsive values helper
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

// Spacing tokens (purely semantic spacing scale)
export type SpacingToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Background color tokens (purely semantic)
export type BgToken =
  | 'app'
  | 'surface'
  | 'primary'
  | 'accent'
  | 'muted'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'transparent';

// Foreground text color tokens (purely semantic)
export type ColorToken =
  | 'primary'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'white'
  | 'black';

// Border radius tokens
export type RadiusToken = 'none' | 'sm' | 'md' | 'lg' | 'full';

// Elevation shadow tokens
export type ShadowToken = 'none' | 'surface' | 'overlay' | 'modal';

// Border style/color tokens
export type BorderToken = boolean | 'default' | 'subtle' | 'primary' | 'danger' | 'none';

// Stack layering z-index tokens
export type ZIndexToken = 'auto' | 'none' | 10 | 20 | 30 | 40 | 50 | 100 | 999 | 9999;

// Layout-specific properties
export type DisplayProp = 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'inline-grid' | 'none';
export type FlexDirectionProp = 'row' | 'row-reverse' | 'col' | 'col-reverse';
export type AlignItemsProp = 'start' | 'center' | 'end' | 'baseline' | 'stretch';
export type JustifyContentProp = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
export type FlexWrapProp = 'wrap' | 'nowrap' | 'wrap-reverse';
export type GridTemplateColumnsProp = 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'none';

// Style properties supported by Box
export interface BoxStyleProps {
  // Spacing Props
  p?: Responsive<SpacingToken>;
  px?: Responsive<SpacingToken>;
  py?: Responsive<SpacingToken>;
  pt?: Responsive<SpacingToken>;
  pr?: Responsive<SpacingToken>;
  pb?: Responsive<SpacingToken>;
  pl?: Responsive<SpacingToken>;

  m?: Responsive<SpacingToken>;
  mx?: Responsive<SpacingToken>;
  my?: Responsive<SpacingToken>;
  mt?: Responsive<SpacingToken>;
  mr?: Responsive<SpacingToken>;
  mb?: Responsive<SpacingToken>;
  ml?: Responsive<SpacingToken>;

  // Colors
  bg?: Responsive<BgToken>;
  color?: Responsive<ColorToken>;

  // Visuals
  rounded?: Responsive<RadiusToken>;
  shadow?: Responsive<ShadowToken>;
  border?: Responsive<BorderToken>;
  zIndex?: Responsive<ZIndexToken>;

  // Layouts
  display?: Responsive<DisplayProp>;
  flexDirection?: Responsive<FlexDirectionProp>;
  alignItems?: Responsive<AlignItemsProp>;
  justifyContent?: Responsive<JustifyContentProp>;
  flexWrap?: Responsive<FlexWrapProp>;
  gridTemplateColumns?: Responsive<GridTemplateColumnsProp>;
  gap?: Responsive<SpacingToken>;

  // Debugging Mode
  debug?: boolean;
}

// Polymorphic utility types
export type BoxOwnProps<E extends React.ElementType = 'div'> = BoxStyleProps & {
  as?: E;
  asChild?: boolean;
};

// Generic polymorphic type combining own props with the element's actual props
export type BoxProps<E extends React.ElementType = 'div'> = BoxOwnProps<E> &
  Omit<React.ComponentPropsWithoutRef<E>, keyof BoxOwnProps<E>>;

// Generic ref type for the component
export type PolymorphicRef<E extends React.ElementType> = React.ComponentPropsWithRef<E>['ref'];

// Type-safe Box component definition
export type BoxComponent = <E extends React.ElementType = 'div'>(
  props: BoxProps<E> & { ref?: PolymorphicRef<E> }
) => React.ReactElement | null;

// Helper to construct spacing maps statically to ensure Tailwind compilation
export const pMap: Record<SpacingToken, string> = {
  none: 'p-0',
  xs: 'p-[var(--ds-spacing-1)]',
  sm: 'p-[var(--ds-spacing-2)]',
  md: 'p-[var(--ds-spacing-4)]',
  lg: 'p-[var(--ds-spacing-6)]',
  xl: 'p-[var(--ds-spacing-8)]',
};

export const pxMap: Record<SpacingToken, string> = {
  none: 'px-0',
  xs: 'px-[var(--ds-spacing-1)]',
  sm: 'px-[var(--ds-spacing-2)]',
  md: 'px-[var(--ds-spacing-4)]',
  lg: 'px-[var(--ds-spacing-6)]',
  xl: 'px-[var(--ds-spacing-8)]',
};

export const pyMap: Record<SpacingToken, string> = {
  none: 'py-0',
  xs: 'py-[var(--ds-spacing-1)]',
  sm: 'py-[var(--ds-spacing-2)]',
  md: 'py-[var(--ds-spacing-4)]',
  lg: 'py-[var(--ds-spacing-6)]',
  xl: 'py-[var(--ds-spacing-8)]',
};

export const ptMap: Record<SpacingToken, string> = {
  none: 'pt-0',
  xs: 'pt-[var(--ds-spacing-1)]',
  sm: 'pt-[var(--ds-spacing-2)]',
  md: 'pt-[var(--ds-spacing-4)]',
  lg: 'pt-[var(--ds-spacing-6)]',
  xl: 'pt-[var(--ds-spacing-8)]',
};

export const prMap: Record<SpacingToken, string> = {
  none: 'pr-0',
  xs: 'pr-[var(--ds-spacing-1)]',
  sm: 'pr-[var(--ds-spacing-2)]',
  md: 'pr-[var(--ds-spacing-4)]',
  lg: 'pr-[var(--ds-spacing-6)]',
  xl: 'pr-[var(--ds-spacing-8)]',
};

export const pbMap: Record<SpacingToken, string> = {
  none: 'pb-0',
  xs: 'pb-[var(--ds-spacing-1)]',
  sm: 'pb-[var(--ds-spacing-2)]',
  md: 'pb-[var(--ds-spacing-4)]',
  lg: 'pb-[var(--ds-spacing-6)]',
  xl: 'pb-[var(--ds-spacing-8)]',
};

export const plMap: Record<SpacingToken, string> = {
  none: 'pl-0',
  xs: 'pl-[var(--ds-spacing-1)]',
  sm: 'pl-[var(--ds-spacing-2)]',
  md: 'pl-[var(--ds-spacing-4)]',
  lg: 'pl-[var(--ds-spacing-6)]',
  xl: 'pl-[var(--ds-spacing-8)]',
};

export const mMap: Record<SpacingToken, string> = {
  none: 'm-0',
  xs: 'm-[var(--ds-spacing-1)]',
  sm: 'm-[var(--ds-spacing-2)]',
  md: 'm-[var(--ds-spacing-4)]',
  lg: 'm-[var(--ds-spacing-6)]',
  xl: 'm-[var(--ds-spacing-8)]',
};

export const mxMap: Record<SpacingToken, string> = {
  none: 'mx-0',
  xs: 'mx-[var(--ds-spacing-1)]',
  sm: 'mx-[var(--ds-spacing-2)]',
  md: 'mx-[var(--ds-spacing-4)]',
  lg: 'mx-[var(--ds-spacing-6)]',
  xl: 'mx-[var(--ds-spacing-8)]',
};

export const myMap: Record<SpacingToken, string> = {
  none: 'my-0',
  xs: 'my-[var(--ds-spacing-1)]',
  sm: 'my-[var(--ds-spacing-2)]',
  md: 'my-[var(--ds-spacing-4)]',
  lg: 'my-[var(--ds-spacing-6)]',
  xl: 'my-[var(--ds-spacing-8)]',
};

export const mtMap: Record<SpacingToken, string> = {
  none: 'mt-0',
  xs: 'mt-[var(--ds-spacing-1)]',
  sm: 'mt-[var(--ds-spacing-2)]',
  md: 'mt-[var(--ds-spacing-4)]',
  lg: 'mt-[var(--ds-spacing-6)]',
  xl: 'mt-[var(--ds-spacing-8)]',
};

export const mrMap: Record<SpacingToken, string> = {
  none: 'mr-0',
  xs: 'mr-[var(--ds-spacing-1)]',
  sm: 'mr-[var(--ds-spacing-2)]',
  md: 'mr-[var(--ds-spacing-4)]',
  lg: 'mr-[var(--ds-spacing-6)]',
  xl: 'mr-[var(--ds-spacing-8)]',
};

export const mbMap: Record<SpacingToken, string> = {
  none: 'mb-0',
  xs: 'mb-[var(--ds-spacing-1)]',
  sm: 'mb-[var(--ds-spacing-2)]',
  md: 'mb-[var(--ds-spacing-4)]',
  lg: 'mb-[var(--ds-spacing-6)]',
  xl: 'mb-[var(--ds-spacing-8)]',
};

export const mlMap: Record<SpacingToken, string> = {
  none: 'ml-0',
  xs: 'ml-[var(--ds-spacing-1)]',
  sm: 'ml-[var(--ds-spacing-2)]',
  md: 'ml-[var(--ds-spacing-4)]',
  lg: 'ml-[var(--ds-spacing-6)]',
  xl: 'ml-[var(--ds-spacing-8)]',
};

export const gapMap: Record<SpacingToken, string> = {
  none: 'gap-0',
  xs: 'gap-[var(--ds-spacing-1)]',
  sm: 'gap-[var(--ds-spacing-2)]',
  md: 'gap-[var(--ds-spacing-4)]',
  lg: 'gap-[var(--ds-spacing-6)]',
  xl: 'gap-[var(--ds-spacing-8)]',
};

// Colors
export const bgMap: Record<BgToken, string> = {
  app: 'bg-[var(--ds-bg-app)]',
  surface: 'bg-[var(--ds-bg-surface)]',
  primary: 'bg-[var(--ds-bg-primary)]',
  accent: 'bg-[var(--ds-bg-accent-purple)]',
  muted: 'bg-[var(--color-bg-secondary)]',
  success: 'bg-[var(--ds-status-success-bg)]',
  warning: 'bg-[var(--ds-status-warning-bg)]',
  danger: 'bg-[var(--ds-status-danger-bg)]',
  info: 'bg-[var(--ds-status-info-bg)]',
  transparent: 'bg-transparent',
};

export const colorMap: Record<ColorToken, string> = {
  primary: 'text-[var(--ds-text-primary)]',
  muted: 'text-[var(--ds-text-muted)]',
  accent: 'text-[var(--ds-color-primary)]',
  success: 'text-[var(--ds-status-success-text)]',
  warning: 'text-[var(--ds-status-warning-text)]',
  danger: 'text-[var(--ds-status-danger-text)]',
  info: 'text-[var(--ds-status-info-text)]',
  white: 'text-white',
  black: 'text-black',
};

// Radius
export const roundedMap: Record<RadiusToken, string> = {
  none: 'rounded-none',
  sm: 'rounded-[var(--ds-radius-sm)]',
  md: 'rounded-[var(--ds-radius-md)]',
  lg: 'rounded-[var(--ds-radius-lg)]',
  full: 'rounded-full',
};

// Shadow
export const shadowMap: Record<ShadowToken, string> = {
  none: 'shadow-none',
  surface: 'shadow-[var(--elevation-surface)]',
  overlay: 'shadow-[var(--elevation-overlay)]',
  modal: 'shadow-[var(--elevation-modal)]',
};

// Z-index
export const zIndexMap: Record<ZIndexToken, string> = {
  auto: 'z-auto',
  none: 'z-0',
  10: 'z-10',
  20: 'z-20',
  30: 'z-30',
  40: 'z-40',
  50: 'z-50',
  100: 'z-[100]',
  999: 'z-[999]',
  9999: 'z-[9999]',
};

// Borders
export const borderMap: Record<string, string> = {
  true: 'border border-[var(--border-default)]',
  false: 'border-none',
  none: 'border-none',
  default: 'border border-[var(--border-default)]',
  subtle: 'border border-[var(--border-subtle)]',
  primary: 'border border-[var(--ds-bg-primary)]',
  danger: 'border border-[var(--action-danger)]',
};

// Display
export const displayMap: Record<DisplayProp, string> = {
  block: 'block',
  inline: 'inline',
  'inline-block': 'inline-block',
  flex: 'flex',
  'inline-flex': 'inline-flex',
  grid: 'grid',
  'inline-grid': 'inline-grid',
  none: 'hidden',
};

// Flex properties
export const flexDirectionMap: Record<FlexDirectionProp, string> = {
  row: 'flex-row',
  'row-reverse': 'flex-row-reverse',
  col: 'flex-col',
  'col-reverse': 'flex-col-reverse',
};

export const alignItemsMap: Record<AlignItemsProp, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  baseline: 'items-baseline',
  stretch: 'items-stretch',
};

export const justifyContentMap: Record<JustifyContentProp, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};

export const flexWrapMap: Record<FlexWrapProp, string> = {
  wrap: 'flex-wrap',
  nowrap: 'flex-nowrap',
  'wrap-reverse': 'flex-wrap-reverse',
};

// Grid properties
export const gridTemplateColumnsMap: Record<GridTemplateColumnsProp, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
  none: 'grid-cols-none',
};
