'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface PreProps
  extends React.HTMLAttributes<HTMLPreElement>,
    Omit<VariantProps<typeof typographyContract>, 'variant'> {
  asChild?: boolean;
}

/**
 * Pre component.
 * Renders preformatted block code blocks conforming to the design token spec.
 */
export const Pre = React.forwardRef<HTMLPreElement, PreProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Tag = asChild ? Slot : 'pre';
    return (
      <Tag
        ref={ref}
        className={cn(typographyContract({ variant: 'pre' }), className)}
        {...props}
      />
    );
  }
);

Pre.displayName = 'Pre';
