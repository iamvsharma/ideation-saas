'use client';

import { PricingCardHeader } from './PricingCardHeader';
import { PricingCardPrice } from './PricingCardPrice';

interface PricingCardContentProps {
  title: string;
  desc: string;
  popular?: boolean;
  price: string;
  subPrice: string;
}

export function PricingCardContent({ 
  title, 
  desc, 
  popular, 
  price, 
  subPrice 
}: PricingCardContentProps) {
  return (
    <div className="space-y-4">
      <PricingCardHeader title={title} desc={desc} popular={popular} />
      <PricingCardPrice price={price} subPrice={subPrice} />
    </div>
  );
}
