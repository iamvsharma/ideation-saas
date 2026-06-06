'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface CodeProps
  extends React.HTMLAttributes<HTMLElement>,
    Omit<VariantProps<typeof typographyContract>, 'variant'> {
  asChild?: boolean;
}

/**
 * Code component.
 * Renders inline code snippets conforming to the design token spec.
 */
export const Code = React.forwardRef<HTMLElement, CodeProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Tag = asChild ? Slot : 'code';
    return (
      <Tag
        ref={ref}
        className={cn(typographyContract({ variant: 'code' }), className)}
        {...props}
      />
    );
  }
);

Code.displayName = 'Code';
