'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import posthog from 'posthog-js';

interface SecurityBannerCTAProps {
  href: string;
  label: string;
}

export function SecurityBannerCTA({ href, label }: SecurityBannerCTAProps) {
  const handleClick = () => {
    posthog.capture('security_banner_clicked', {
      destination: href,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={cn(
        "text-xs font-bold text-foreground inline-flex items-center gap-2 px-4 py-2",
        "rounded-lg transition-all duration-200",
        "hover:bg-background/80 hover:shadow-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      )}
    >
      {label}
      <ArrowRight 
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" 
        aria-hidden="true" 
      />
    </Link>
  );
}
