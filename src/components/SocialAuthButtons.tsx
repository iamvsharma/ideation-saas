"use client";

import { Button } from "@/components/ui/button";
import { GoogleIcon, XIcon } from "@/components/icons/sso";

interface SocialAuthButtonsProps {
  isLoading?: boolean;
}

/**
 * Encapsulates federated SSO OAuth protocol triggers within a beautifully consistent layout container.
 */
export function SocialAuthButtons({ isLoading }: SocialAuthButtonsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Button
        type="button"
        variant="secondary"
        disabled={isLoading}
        className="relative overflow-hidden bg-foreground/[0.03] hover:bg-foreground/[0.08] border border-border/80 hover:border-primary/40 rounded-xl h-11 shadow-[0_2px_10px_rgba(0,0,0,0.05)] text-foreground/80 hover:text-foreground transition-all duration-300 font-medium tracking-tight group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <GoogleIcon />
        <span className="relative z-10">Google</span>
      </Button>
      <Button
        type="button"
        variant="secondary"
        disabled={isLoading}
        className="relative overflow-hidden bg-foreground/[0.03] hover:bg-foreground/[0.08] border border-border/80 hover:border-primary/40 rounded-xl h-11 shadow-[0_2px_10px_rgba(0,0,0,0.05)] text-foreground/80 hover:text-foreground transition-all duration-300 font-medium tracking-tight group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <XIcon />
        <span className="relative z-10">X.com</span>
      </Button>
    </div>
  );
}
