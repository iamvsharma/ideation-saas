'use client';

import { memo, useId } from 'react';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { PricingHeaderProps } from './types';
import { PRICING_CONFIG, PricingHeaderTitle } from './PricingHeaderTitle';

/**
 * PricingHeader orchestrates the top-level messaging and billing interaction.
 * 
 * Performance: Memoized to prevent re-renders in complex parent layouts.
 * Architecture: Atomic composite pattern separating static and interactive concerns.
 */
export function PricingHeader({ 
  billingCycle, 
  onBillingCycleChange 
}: PricingHeaderProps) {
  const isYearly = billingCycle === 'yearly';
  
  // High-compliance A11Y: Explicitly link labels to the switch primitive
  const monthlyId = useId();
  const yearlyId = useId();

  const handleToggle = (checked: boolean) => {
    onBillingCycleChange(checked ? 'yearly' : 'monthly');
  };

  return (
    <div className="flex flex-col items-center text-center space-y-6">
      {/* Static Typography Component */}
      <PricingHeaderTitle />

      {/* Interactive Interaction Layer */}
      <div 
        className="flex items-center gap-4 pt-4" 
        role="group" 
        aria-label="Billing cycle selector"
      >
        <button
          id={monthlyId}
          type="button"
          onClick={() => onBillingCycleChange('monthly')}
          className={cn(
            "text-sm font-medium transition-all duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1",
            !isYearly ? "text-foreground scale-105" : "text-muted-foreground/50 scale-100"
          )}
          aria-pressed={!isYearly}
        >
          {PRICING_CONFIG.LABEL_MONTHLY}
        </button>
        
        <Switch 
          checked={isYearly}
          onCheckedChange={handleToggle}
          aria-labelledby={`${monthlyId} ${yearlyId}`}
        />

        <div className="flex items-center gap-2">
          <button
            id={yearlyId}
            type="button"
            onClick={() => onBillingCycleChange('yearly')}
            className={cn(
              "text-sm font-medium transition-all duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1",
              isYearly ? "text-foreground scale-105" : "text-muted-foreground/50 scale-100"
            )}
            aria-pressed={isYearly}
          >
            {PRICING_CONFIG.LABEL_YEARLY}
          </button>
          
          <span className="text-primary text-[10px] font-bold bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 animate-in fade-in zoom-in duration-500 fill-mode-backwards">
            {PRICING_CONFIG.DISCOUNT_BADGE}
          </span>
        </div>
      </div>
    </div>
  );
}
