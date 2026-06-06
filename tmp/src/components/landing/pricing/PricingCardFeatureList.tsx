'use client';

import { Check } from 'lucide-react';

import { PricingCardFeatureListProps } from './types';

export function PricingCardFeatureList({ features }: PricingCardFeatureListProps) {
  return (
    <div className="space-y-4 flex-1">
      {features.map((f, i) => (
        <div key={i} className="flex items-start gap-3 text-[13px] text-foreground/80 font-medium leading-tight">
          <Check className="w-3.5 h-3.5 text-muted-foreground/60 mt-0.5 shrink-0" />
          {f}
        </div>
      ))}
    </div>
  );
}
