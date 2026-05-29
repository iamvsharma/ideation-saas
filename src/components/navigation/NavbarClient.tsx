"use client";

import { useState, ReactNode, memo, useCallback } from 'react';
import { Menu } from 'lucide-react';
import { useScroll } from '@/hooks/useScroll';
import { cn } from '@/lib/utils';
import MobileMenu from '@/components/navigation/MobileMenu';
import { NavItem } from '@/components/navigation/BaseNavbar';

/**
 * Configuration properties for the NavbarClient component.
 */
interface NavbarClientProps {
  children: ReactNode;
  navItems: NavItem[];
  logoLabel?: string;
  className?: string;
  /** Custom scroll distance to trigger navbar visual change */
  scrollThreshold?: number;
}

/**
 * Production-grade Client-side Navigation Container.
 * Manages scroll-based transitions and mobile navigation state with high-performance hooks.
 */
const NavbarClient = memo(({ 
  children, 
  navItems, 
  logoLabel, 
  className,
  scrollThreshold = 20
}: NavbarClientProps) => {
  // Hook specifically optimized to trigger at a custom scroll threshold
  const isScrolled = useScroll(scrollThreshold);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Memoized handlers for mobile menu state
  const openMobileMenu = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <>
      <nav 
        role="navigation"
        aria-label="Primary Navigation"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
          isScrolled 
            ? "bg-background/80 backdrop-blur-xl h-14 shadow-sm" 
            : "bg-transparent h-16 sm:h-20",
          className
        )} 
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between gap-4">
          {/* Logo and Static Navigation (Passed as Server Components) */}
          {children}
          
          {/* Mobile Menu Trigger */}
          <button 
            type="button"
            onClick={openMobileMenu}
            aria-label="Open Mobile Menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className={cn(
              "p-2 md:hidden rounded-lg transition-colors shrink-0",
              "hover:bg-foreground/5 active:scale-95",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            )}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <MobileMenu 
        id="mobile-navigation-drawer"
        isOpen={isMobileMenuOpen} 
        onClose={closeMobileMenu} 
        items={navItems}
        logoLabel={logoLabel}
      />
    </>
  );
});

NavbarClient.displayName = "NavbarClient";

export default NavbarClient;
