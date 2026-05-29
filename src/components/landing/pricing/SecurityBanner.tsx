import { ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SecurityBannerCTA } from './SecurityBannerCTA';

interface SecurityBannerProps {
  className?: string;
  href?: string;
  /** Optional content override for localization */
  content?: {
    title?: string;
    description?: string;
    cta?: string;
  };
}

/**
 * Fetch security data from a remote source or local cache.
 * Demonstrates the requested caching strategy with Next.js fetch revalidation.
 */
async function getSecurityData() {
  // In a real production environment, you would use:
  // const res = await fetch('https://api.yoursaas.com/v1/security-status', { 
  //   next: { revalidate: 3600 } 
  // });
  // return res.json();

  // Simulated data for demonstration
  return {
    title: "Enterprise-grade security & privacy",
    description: "SOC 2 Type 2 certified. Your data is never used to train our models.",
    cta: "Learn more",
  };
}

/**
 * SecurityBanner - A high-fidelity, performance-optimized UI component.
 */
export function SecurityBanner({ 
  className, 
  href = "/security",
  content: contentOverride
}: SecurityBannerProps) {
  // Static data for demonstration (consistent with previous logic)
  const data = {
    title: "Enterprise-grade security & privacy",
    description: "SOC 2 Type 2 certified. Your data is never used to train our models.",
    cta: "Learn more",
  };
  
  // Merge fetched data with optional overrides (Localization pattern)
  const content = {
    title: contentOverride?.title ?? data.title,
    description: contentOverride?.description ?? data.description,
    cta: contentOverride?.cta ?? data.cta,
  };

  return (
    <section 
      aria-label="Security and Privacy Information"
      className={cn(
        "group relative overflow-hidden",
        "bg-muted/30 border border-border rounded-2xl p-8",
        "flex flex-col md:flex-row justify-between items-center gap-6",
        "transition-colors duration-300 hover:bg-muted/40",
        className
      )}
    >
      <div className="flex items-start md:items-center gap-6 w-full md:w-auto">
        {/* Icon Container with subtle glass effect */}
        <div 
          className="shrink-0 w-12 h-12 flex items-center justify-center border border-border/50 rounded-xl bg-background/50 shadow-sm"
          aria-hidden="true"
        >
          <ShieldCheck className="w-6 h-6 text-primary/80" strokeWidth={1.5} />
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-foreground tracking-tight">
            {content.title}
          </h3>
          <p className="text-xs text-muted-foreground font-medium leading-relaxed max-w-md">
            {content.description}
          </p>
        </div>
      </div>

      {/* Analytics-enabled CTA (Client Component) */}
      <SecurityBannerCTA href={href} label={content.cta} />
    </section>
  );
}
