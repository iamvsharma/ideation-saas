'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { PricingCardContent } from './PricingCardContent';
import { PricingCardButton } from './PricingCardButton';
import { PricingCardFeatureList } from './PricingCardFeatureList';
import { PricingCardProps } from './types';

/**
 * PricingCard represents a single pricing tier.
 * 
 * Performance: Optimized with targeted CSS transitions and React.memo.
 * Architecture: Utilizes standard UI library CardContent for design system consistency.
 * A11Y: Implements ARIA roles and screen-reader only context.
 */
const PricingCardComponent = ({ 
  title, 
  desc, 
  price, 
  subPrice = "/month", 
  btnText, 
  features, 
  popular, 
  variant = "outline" 
}: PricingCardProps) => {
  return (
    <Card 
      role="article"
      aria-label={`${title} pricing plan`}
      className={cn(
        "rounded-[8px] h-full relative border-0 bg-white text-black",
        "transition-[box-shadow,transform] duration-300 ease-out",
        "shadow-sm hover:shadow-xl hover:-translate-y-1",
        popular ? "ring-2 ring-primary border-transparent" : "border border-border"
      )}
    >
      {/* Visual & A11Y Recommendation Context */}
      {popular && (
        <span className="sr-only">Recommended Plan</span>
      )}

      <CardContent className="p-6 md:p-8 flex flex-col gap-8 h-full">
        <PricingCardContent 
          title={title} 
          desc={desc} 
          popular={popular} 
          price={price} 
          subPrice={subPrice} 
        />

        <PricingCardButton text={btnText} variant={variant || "outline"} />

        <PricingCardFeatureList features={features} />
      </CardContent>
    </Card>
  );
};

export const PricingCard = memo(PricingCardComponent);

PricingCard.displayName = 'PricingCard';
