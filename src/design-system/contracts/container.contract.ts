import React from 'react';
import { Responsive, PolymorphicRef } from './box.contract';

// Container size variants
export type ContainerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

// Container padding options mapped to tokens
export type ContainerPadding = 'none' | 'sm' | 'md' | 'lg';

// Style-specific options for Container
export interface ContainerStyleProps {
  size?: Responsive<ContainerSize>;
  padding?: Responsive<ContainerPadding>;
  fluid?: boolean;
  centerContent?: boolean;
  debug?: boolean;
}

// Polymorphic utility types for Container
export type ContainerOwnProps<E extends React.ElementType = 'div'> = ContainerStyleProps & {
  as?: E;
  asChild?: boolean;
};

// Generic polymorphic type combining own props with standard HTML attributes of the element
export type ContainerProps<E extends React.ElementType = 'div'> = ContainerOwnProps<E> &
  Omit<React.ComponentPropsWithoutRef<E>, keyof ContainerOwnProps<E>>;

// Type-safe Container component interface definition
export type ContainerComponent = <E extends React.ElementType = 'div'>(
  props: ContainerProps<E> & { ref?: PolymorphicRef<E> }
) => React.ReactElement | null;

// Size max-width mappings using tailwind arbitrary styles pointing to standard screens
export const sizeMap: Record<ContainerSize, string> = {
  xs: 'max-w-[320px]',
  sm: 'max-w-[640px]',
  md: 'max-w-[768px]',
  lg: 'max-w-[1024px]',
  xl: 'max-w-[1280px]',
  '2xl': 'max-w-[1536px]',
  full: 'max-w-full',
};

// Spacing padding mappings utilizing our spacing tokens and container variables
export const paddingMap: Record<ContainerPadding, string> = {
  none: 'px-0',
  sm: 'px-[var(--ds-spacing-4)]', // 16px / 1rem
  md: 'px-[var(--spacing-container)]', // 24px / 1.5rem
  lg: 'px-[var(--ds-spacing-8)]', // 32px / 2rem
};

// Center content utility classes (applying flex column bounds)
export const centerContentMap = {
  true: 'flex flex-col items-center justify-center text-center',
  false: '',
};

// Debug layout boundary rendering helper
export const debugMap = {
  true: 'outline-2 outline-dashed outline-pink-500/60 bg-pink-500/5',
  false: '',
};
