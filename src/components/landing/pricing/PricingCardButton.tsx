'use client';

import { cn } from '@/lib/utils';
import { PricingCardButtonProps } from './types';

export function PricingCardButton({ text, variant }: PricingCardButtonProps) {
  return (
    <button className={cn(
      "w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] border",
      variant === "solid" 
        ? "bg-primary text-primary-foreground border-primary hover:opacity-90" 
        : "bg-background text-foreground border-primary/30 hover:bg-primary/10 hover:text-primary"
    )}>
      {text}
    </button>
  );
}
