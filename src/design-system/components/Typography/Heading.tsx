'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    Omit<VariantProps<typeof typographyContract>, 'variant'> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  asChild?: boolean;
}

/**
 * Primitive Heading component.
 * Ensures strict compliance with semantic heading design tokens.
 * Automatically aligns typography styling contract variants to HTML tag levels.
 */
export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as: Component = 'h1', asChild = false, children, ...props }, ref) => {
    const Tag = asChild ? Slot : Component;

    return (
      <Tag
        ref={ref as any}
        className={cn(typographyContract({ variant: Component }), className)}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Heading.displayName = 'Heading';
