"use client";

import React, { memo, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Configuration for the NavLink component.
 */
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** If true, the link is only active if the path matches exactly. */
  exact?: boolean;
  /** Optional icon to display alongside the text */
  icon?: LucideIcon;
  /** Visual style for the active indicator */
  variant?: 'underline' | 'pill' | 'border-left';
  /** Optional keyboard shortcut (triggered via Cmd/Ctrl + shortcut) */
  shortcut?: string;
  /** Optional prefetching control for Next.js */
  prefetch?: boolean;
  /** Optional hover event for pre-loading or analytics */
  onMouseEnter?: React.MouseEventHandler<HTMLAnchorElement>;
}

/**
 * A production-grade NavLink with shared layout animations, variants, and shortcuts.
 * Features: ARIA compliance, Sub-route awareness, and high-fidelity Framer Motion transitions.
 */
const NavLink = memo(({ 
  href, 
  children, 
  className, 
  exact = false, 
  icon: Icon, 
  variant = 'underline',
  shortcut,
  prefetch,
  onMouseEnter
}: NavLinkProps) => {
  const pathname = usePathname();
  const router = useRouter();

  // Optimized Route Detection
  const isActive = useMemo(() => {
    if (exact) return pathname === href;
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }, [pathname, href, exact]);

  // Keyboard Shortcut Logic (Hardened for Usability)
  useEffect(() => {
    if (!shortcut) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Check for Meta/Ctrl key
      if (!(e.metaKey || e.ctrlKey) || e.key !== shortcut) return;

      // 2. SAFETY: Don't trigger if user is typing in an input/editable area
      const target = e.target as HTMLElement;
      const isEditable = 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.isContentEditable;
      
      if (isEditable) return;

      e.preventDefault();
      router.push(href);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcut, href, router]);
  
  // Hover Intent Prefetching Logic
  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Manually trigger prefetch on hover to prioritize navigation speed
    if (prefetch !== false) {
      router.prefetch(href);
    }
    // Forward to original onMouseEnter if present
    onMouseEnter?.(e);
  };

  // Mapping variants to their respective Tailwind classes
  const indicatorStyles = {
    pill: "absolute inset-0 bg-primary/10 rounded-lg -z-10",
    "border-left": "absolute left-0 top-1 bottom-1 w-[3px] bg-primary rounded-r-full z-0"
  };

  return (
    <Link 
      href={href} 
      prefetch={prefetch}
      onMouseEnter={handleMouseEnter}
      aria-current={isActive ? "page" : undefined}
      title={shortcut ? `Shortcut: Cmd + ${shortcut}` : undefined}
      className={cn(
        "relative flex items-center gap-2.5 text-sm font-semibold transition-all outline-none py-2 px-3 rounded-lg group h-full",
        isActive 
          ? variant === 'pill' ? "text-primary" : "text-foreground" 
          : "text-muted-foreground hover:text-foreground focus-visible:text-foreground",
        className
      )}
    >
      {Icon && (
        <Icon className={cn(
          "w-4 h-4 transition-colors",
          isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
        )} />
      )}
      
      <span className="relative z-10">{children}</span>

      {/* Shared Layout Animation Indicator */}
      {isActive && variant !== 'underline' && (
        <motion.span
          layoutId={`nav-active-indicator-${variant}`}
          className={indicatorStyles[variant as keyof typeof indicatorStyles]}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 30,
            mass: 0.8 // Slightly snappier mass for better perceived performance
          }}
        />
      )}
    </Link>
  );
});

NavLink.displayName = "NavLink";

export default NavLink;
