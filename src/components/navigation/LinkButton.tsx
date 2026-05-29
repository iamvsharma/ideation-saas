"use client";

import Link, { LinkProps } from 'next/link';
import React, { ReactNode, memo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Configuration properties for the LinkButton component.
 * Extends standard Next.js LinkProps for full framework compatibility.
 */
interface LinkButtonProps extends LinkProps {
  /** The content to be rendered inside the button */
  children: ReactNode;
  /** Optional additional CSS classes for styling */
  className?: string;
  /** Optional ARIA label for accessibility */
  'aria-label'?: string;
  /** Optional target for external links */
  target?: string;
  /** Visual variant of the button */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /** Optional size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Optional icon to display before the text */
  leftIcon?: LucideIcon;
  /** Optional icon to display after the text */
  rightIcon?: LucideIcon;
}

/**
 * A production-grade reusable button component built on Next.js Link.
 * 
 * Features:
 * - Optimized with Tailwind Merge (cn) to prevent class conflicts.
 * - Performance hardened with React.memo and hover-intent prefetching.
 * - A11y compliant with full LinkProps inheritance and icon support.
 * - Premium interactive effects (scaling, glow, transitions).
 */
const LinkButton = memo(({ 
  href, 
  children, 
  className, 
  variant = 'primary',
  size = 'md',
  target,
  prefetch = false, // Disabled by default for better performance
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  'aria-label': ariaLabel,
  onMouseEnter,
  ...props 
}: LinkButtonProps) => {
  const router = useRouter();

  /**
   * Hover-Intent Prefetching Logic
   * Manually triggers Next.js prefetching on hover to optimize LCP and navigation speed.
   */
  const handleMouseEnter = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    // Manually trigger prefetch on hover if not disabled
    if (prefetch !== false && typeof href === 'string') {
      router.prefetch(href);
    }
    // Forward to original onMouseEnter if present
    onMouseEnter?.(e);
  }, [href, prefetch, router, onMouseEnter]);

  // Base structural classes
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none gap-2 rounded-xl whitespace-nowrap";
  
  // Variant-specific styling
  const variants = {
    primary: "bg-primary text-primary-foreground border border-primary hover:bg-primary/90",
    secondary: "bg-foreground/5 text-foreground border border-border hover:bg-foreground/10",
    outline: "bg-transparent text-foreground border border-border hover:border-primary hover:text-primary",
    ghost: "bg-transparent text-foreground hover:bg-foreground/5",
  };

  // Size-specific styling
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-5 py-2 text-sm",
    lg: "px-7 py-2 text-base",
  };

  // Determine if it's an external link for security
  const isExternal = typeof href === 'string' && href.startsWith('http');
  const rel = isExternal ? 'noopener noreferrer' : undefined;

  return (
    <Link 
      href={href} 
      target={target}
      rel={rel}
      prefetch={prefetch}
      aria-label={ariaLabel}
      onMouseEnter={handleMouseEnter}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {LeftIcon && <LeftIcon className={cn("shrink-0", size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4')} aria-hidden="true" />}
      <span>{children}</span>
      {RightIcon && <RightIcon className={cn("shrink-0", size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4')} aria-hidden="true" />}
    </Link>
  );
});

LinkButton.displayName = "LinkButton";

export default LinkButton;
