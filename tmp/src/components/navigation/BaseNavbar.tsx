import { ReactNode, Suspense } from 'react';
import Link from 'next/link';
import NavLink from '@/components/navigation/NavLink';
import NavbarClient from '@/components/navigation/NavbarClient';
import { cn } from '@/lib/utils';

/**
 * Navigation Architecture Constants
 */
const BREAKPOINTS = {
  DESKTOP: 'md',
} as const;

/**
 * Represents a single navigation link in the navbar.
 */
export interface NavItem {
  /** The text to display for the link */
  label: string;
  /** The target URL for the link */
  href: string;
  /** Optional feature flag key to conditionally show this item */
  flag?: string;
  /** Optional icon for drawer visibility */
  icon?: ReactNode;
}

/**
 * Configuration properties for the BaseNavbar component.
 */
export interface NavbarProps {
  /** Optional logo configuration */
  logo?: {
    icon: ReactNode;
    label: string;
    href: string;
  };
  /** Array of navigation items */
  navItems: NavItem[];
  /** Slot for theme switching logic */
  themeSlot?: ReactNode;
  /** Slot for authentication state actions */
  authSlot?: ReactNode;
  /** Custom children for the right-side action area */
  extraActions?: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Custom scroll distance to trigger navbar visual change */
  scrollThreshold?: number;
  /** Record of active feature flags */
  featureFlags?: Record<string, boolean>;
}

/**
 * BASE NAVBAR FOUNDATION
 * 
 * A high-performance, hybrid (Server + Client) navigation architecture.
 * Implements modern best practices for accessibility, layout stability, and SEO.
 */
export default function BaseNavbar({ 
  logo, 
  navItems, 
  themeSlot,
  authSlot,
  extraActions,
  className,
  scrollThreshold,
  featureFlags = {}
}: NavbarProps) {
  
  // Filter items based on feature flags - Executed once on the server
  const visibleNavItems = navItems.filter(
    item => !item.flag || featureFlags[item.flag] !== false
  );

  return (
    <>
      {/* A11y: Standard "Skip to Content" behavior for keyboard users */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md shadow-2xl"
      >
        Skip to content
      </a>

      <NavbarClient 
        navItems={visibleNavItems} 
        logoLabel={logo?.label}
        className={className}
        scrollThreshold={scrollThreshold}
      >
        {/* Branding: Left-aligned with flex-1 to push nav to center */}
        {logo && (
          <div className="flex-1 flex items-center">
            <LogoSection 
              href={logo.href} 
              icon={logo.icon} 
              label={logo.label} 
            />
          </div>
        )}
        
        {/* Desktop Navigation: Centered on the page */}
        <nav 
          className="hidden md:flex items-center justify-center gap-5 lg:gap-7 h-full flex-initial"
          aria-label="Desktop Navigation"
        >
          {visibleNavItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex-1 flex items-center justify-end gap-3 sm:gap-5">
          <div className="flex items-center gap-1.5">
            {themeSlot}
          </div>
          
          <div className="flex items-center gap-4">
            {extraActions}
            
            <Suspense fallback={<NavbarActionSkeleton />}>
              {authSlot}
            </Suspense>
          </div>
        </div>
      </NavbarClient>
    </>
  );
}

/**
 * SUB-COMPONENT: LogoSection
 * Encapsulates branding logic for cleaner main component flow.
 */
const LogoSection = ({ href, icon, label }: { href: string; icon: ReactNode; label: string }) => (
  <div className="flex items-center gap-3 shrink-0">
    <Link 
      href={href} 
      className={cn(
        "flex items-center gap-3 transition-all duration-300",
        "hover:opacity-80 active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1"
      )}
      aria-label={`${label} Home`}
    >
      <div className="flex items-center justify-center select-none" aria-hidden="true">
        {icon}
      </div>
      <span className="text-lg font-extrabold tracking-tight text-foreground hidden sm:block">
        {label}
      </span>
    </Link>
  </div>
);

/**
 * SUB-COMPONENT: NavbarActionSkeleton
 * Hardened skeleton to prevent layout shift during authentication resolve.
 */
const NavbarActionSkeleton = () => (
  <div 
    className="w-[120px] h-9 rounded-full bg-foreground/[0.03] animate-pulse border border-border/40" 
    aria-hidden="true"
  />
);
