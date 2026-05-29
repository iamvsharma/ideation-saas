'use client';

import { useState } from 'react';
import { PricingHeader } from './pricing/PricingHeader';
import { PricingCard } from './pricing/PricingCard';
import { SecurityBanner } from './pricing/SecurityBanner';

export default function PricingTable() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="py-24 bg-background text-foreground transition-colors duration-500">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        
        <PricingHeader 
          billingCycle={billingCycle} 
          onBillingCycleChange={setBillingCycle} 
        />

        {/* Four Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          
          <PricingCard 
            title="Free"
            desc="For getting started"
            price="$0"
            btnText="Get started"
            features={[
              "10K messages / month with IdeaSpark mini",
              "Access to basic validation",
              "Standard research mode",
              "Limited file uploads",
              "Basic data analysis",
              "Community support"
            ]}
          />

          <PricingCard 
            title="Plus"
            desc="For individuals"
            price={billingCycle === 'monthly' ? "$20" : "$16"}
            btnText="Get Plus"
            features={[
              "50K messages / month with IdeaSpark 4o",
              "Access to 4o, 4o mini, DALL-E 3, and more",
              "Advanced market analysis",
              "File uploads & vision",
              "Custom Spark GPTs",
              "Priority support"
            ]}
          />

          <PricingCard 
            title="Team"
            desc="For teams & small businesses"
            price={billingCycle === 'monthly' ? "$25" : "$20"}
            subPrice="user/month*"
            btnText="Get Team"
            popular
            variant="solid"
            features={[
              "Everything in Plus",
              "Higher message limits",
              "Create & share GPTs",
              "Admin controls",
              "Team workspace",
              "Priority support"
            ]}
          />

          <PricingCard 
            title="Enterprise"
            desc="For large organizations"
            price="Custom"
            btnText="Contact sales"
            features={[
              "Everything in Team",
              "Unlimited message limits",
              "SAML SSO",
              "Domain verification",
              "Advanced admin controls",
              "Dedicated support"
            ]}
          />
        </div>

        <div className="text-center text-[10px] text-muted-foreground font-medium">
          * Billed annually, minimum 2 users
        </div>

        <SecurityBanner />
      </div>
    </div>
  );
}
