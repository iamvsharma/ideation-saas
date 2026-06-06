'use client';

import React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { type VariantProps } from 'class-variance-authority';
import { typographyContract } from '../../contracts/typography.contract';
import { cn } from '../../utils/cn';

export interface LabelProps
  extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>,
    Omit<VariantProps<typeof typographyContract>, 'variant'> {}

/**
 * Primitive Label component.
 * Wraps Radix Label primitive and maps styling contract attributes.
 */
export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ className, ...props }, ref) => {
  return (
    <LabelPrimitive.Root
      ref={ref}
      className={cn(typographyContract({ variant: 'label' }), className)}
      {...props}
    />
  );
});

Label.displayName = 'Label';
