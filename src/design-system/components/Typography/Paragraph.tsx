'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface ParagraphProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof typographyContract> {
  asChild?: boolean;
}

/**
 * Paragraph component.
 * Standardizes body copy blocks with styling contract layouts.
 */
export const Paragraph = React.forwardRef<HTMLParagraphElement, ParagraphProps>(
  ({ className, variant = 'body', asChild = false, ...props }, ref) => {
    const Tag = asChild ? Slot : 'p';
    return (
      <Tag
        ref={ref}
        className={cn(typographyContract({ variant }), className)}
        {...props}
      />
    );
  }
);

Paragraph.displayName = 'Paragraph';
