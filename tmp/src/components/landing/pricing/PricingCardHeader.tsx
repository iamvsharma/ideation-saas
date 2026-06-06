'use client';

import { cn } from '@/lib/utils';

import { PricingCardHeaderProps } from './types';

export function PricingCardHeader({ title, desc, popular }: PricingCardHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h4 className="text-xl font-bold text-foreground tracking-tight">{title}</h4>
          <p className="text-xs text-muted-foreground font-medium">{desc}</p>
        </div>
        {popular && (
          <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter whitespace-nowrap">
            Most popular
          </span>
        )}
      </div>
    </div>
  );
}
