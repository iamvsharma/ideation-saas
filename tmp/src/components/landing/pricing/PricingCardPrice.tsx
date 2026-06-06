'use client';

import { PricingCardPriceProps } from './types';

export function PricingCardPrice({ price, subPrice }: PricingCardPriceProps) {
  return (
    <div className="flex items-baseline gap-1 pt-2">
      <span className="text-4xl font-bold text-foreground tracking-tight">{price}</span>
      <span className="text-muted-foreground text-xs font-medium">{subPrice}</span>
    </div>
  );
}
