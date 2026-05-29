'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface SpanProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof typographyContract> {
  asChild?: boolean;
}

/**
 * Span component.
 * Standardizes inline text wrappers conforming to typography styling contracts.
 */
export const Span = React.forwardRef<HTMLSpanElement, SpanProps>(
  ({ className, variant = 'body', asChild = false, ...props }, ref) => {
    const Tag = asChild ? Slot : 'span';
    return (
      <Tag
        ref={ref}
        className={cn(typographyContract({ variant }), className)}
        {...props}
      />
    );
  }
);

Span.displayName = 'Span';
