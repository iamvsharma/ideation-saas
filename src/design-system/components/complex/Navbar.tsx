'use client';

import React, { useState } from 'react';
import { Button } from '../base/Button';
import { Text } from '../Typography/Text';

import { Menu, X } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  brand: React.ReactNode;
  items: NavItem[];
  actions?: React.ReactNode;
}

/**
 * Complex Responsive Navbar component.
 * Composes layout grids, text variants, and buttons for responsive actions.
 */
export function Navbar({ brand, items, actions }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full border-b border-[var(--border-default)] bg-[var(--color-bg-surface)] px-[var(--spacing-container)] py-3 sticky top-0 z-30 transition-colors">
      <div className="max-w-[var(--sizing-width-7xl)] mx-auto flex items-center justify-between">
        {/* Brand Slot */}
        <div className="flex items-center">{brand}</div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {items.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2">
          {actions}
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      {isOpen && (
        <div className="md:hidden pt-4 pb-2 border-t border-[var(--border-default)] mt-3 space-y-2 animate-in slide-in-from-top duration-[var(--motion-fast)]">
          <div className="flex flex-col gap-2">
            {items.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                className="block px-3 py-2 text-base font-semibold text-[var(--text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--text-primary)] rounded-[var(--border-radius-interactive)] transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>
          {actions && (
            <div className="pt-4 border-t border-[var(--border-default)] px-3 flex flex-col gap-2">
              {actions}
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
