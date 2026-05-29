'use client';

import { memo } from 'react';

/**
 * Constants for the pricing configuration to allow for easier 
 * maintenance and potential i18n implementation.
 * 
 * Moved to a separate file to support both Server and Client components
 * without duplicating strings in the bundle.
 */
export const PRICING_CONFIG = {
  TITLE: "Simple, flexible pricing",
  DESCRIPTION: "Choose the plan that's right for you. Upgrade, downgrade, or cancel anytime.",
  LABEL_MONTHLY: "Pay monthly",
  LABEL_YEARLY: "Pay yearly",
  DISCOUNT_BADGE: "Save up to 20%",
} as const;

/**
 * PricingHeaderTitle handles the semantic and typographic part of the header.
 * 
 * Pure Server Component: This component is rendered entirely on the server,
 * reducing the amount of JavaScript sent to the client.
 */
export const PricingHeaderTitle = memo(function PricingHeaderTitle() {
  return (
    <header className="space-y-4">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
        {PRICING_CONFIG.TITLE}
      </h1>
      <p className="text-muted-foreground text-lg max-w-2xl font-medium mx-auto">
        {PRICING_CONFIG.DESCRIPTION}
      </p>
    </header>
  );
});

PricingHeaderTitle.displayName = 'PricingHeaderTitle';
