'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyContract> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label';
  asChild?: boolean;
  htmlFor?: string;
}

/**
 * Primitive Text typography component.
 * Customizes HTML tag outputs while complying with the typography styling contract.
 * Supports Radix Slot via asChild for flexible rendering.
 */
export const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, variant, as: Component = 'span', asChild = false, children, ...props }, ref) => {
    const Tag = asChild ? Slot : Component;
    return (
      <Tag
        ref={ref as any}
        className={cn(typographyContract({ variant }), className)}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Text.displayName = 'Text';
