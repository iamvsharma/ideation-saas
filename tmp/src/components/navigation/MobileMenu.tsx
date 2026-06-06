"use client";

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X } from 'lucide-react';
import { NavItem } from '@/components/navigation/BaseNavbar';
import AuthActions from '@/components/navigation/AuthActions';

/**
 * Configuration properties for the MobileMenu drawer component.
 */
interface MobileMenuProps {
  /** Optional ID for accessibility references */
  id?: string;
  /** Whether the mobile drawer is currently visible */
  isOpen: boolean;
  /** Function to call when the drawer should be closed (e.g. clicking backdrop or close button) */
  onClose: () => void;
  /** Array of navigation links to display in the drawer */
  items: NavItem[];
  /** Optional brand name to display at the top of the menu */
  logoLabel?: string;
}

/**
 * A slide-in drawer menu optimized for mobile devices.
 * Uses framer-motion for smooth spring animations and backdrop blurring.
 * 
 * @param {MobileMenuProps} props - The component properties.
 * @returns {JSX.Element} The rendered mobile menu drawer.
 */
export default function MobileMenu({ id, isOpen, onClose, items, logoLabel }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60]"
          />
          
          {/* Menu Drawer */}
          <motion.div
            id={id}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[300px] bg-background border-l border-border z-[70] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-10">
              <span className="text-xl font-bold tracking-tight">{logoLabel}</span>
              <button onClick={onClose} className="p-2 hover:bg-foreground/5 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 mb-10">
              {items.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href} 
                  onClick={onClose}
                  className="text-lg font-medium hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-border">
              <AuthActions />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
