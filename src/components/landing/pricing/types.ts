export type BillingCycle = 'monthly' | 'yearly';
export type CardVariant = 'outline' | 'solid';

export interface PricingHeaderProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
}

export interface PricingCardProps {
  title: string;
  desc: string;
  price: string;
  subPrice?: string;
  btnText: string;
  features: string[];
  popular?: boolean;
  variant?: CardVariant;
}

export interface PricingCardHeaderProps {
  title: string;
  desc: string;
  popular?: boolean;
}

export interface PricingCardPriceProps {
  price: string;
  subPrice: string;
}

export interface PricingCardFeatureListProps {
  features: string[];
}

export interface PricingCardButtonProps {
  text: string;
  variant: CardVariant;
}
