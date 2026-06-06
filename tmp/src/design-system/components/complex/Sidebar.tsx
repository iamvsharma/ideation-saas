'use client';

import React, { useState } from 'react';
import { Button } from '../base/Button';
import { Text } from '../Typography/Text';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface SidebarItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  active?: boolean;
}

export interface SidebarGroup {
  title?: string;
  items: SidebarItem[];
}

export interface SidebarProps {
  groups: SidebarGroup[];
  footer?: React.ReactNode;
}

/**
 * Complex Collapsible Sidebar component.
 * Manages its own collapse state, rendering responsive list groups.
 */
export function Sidebar({ groups, footer }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`h-screen flex flex-col justify-between border-r border-[var(--border-default)] bg-[var(--color-bg-surface)] py-6 px-4 transition-all duration-[var(--motion-normal)] sticky top-0 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="space-y-6">
        {/* Collapse Trigger Header */}
        <div className="flex items-center justify-between">
          {!collapsed && (
            <Text variant="label" className="font-black text-[var(--action-primary)]">
              Portal
            </Text>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Navigation Lists */}
        <nav className="space-y-4">
          {groups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              {!collapsed && group.title && (
                <Text
                  variant="caption"
                  className="px-3 font-bold uppercase tracking-wider text-[var(--text-muted)] text-[10px]"
                >
                  {group.title}
                </Text>
              )}
              <div className="space-y-1">
                {group.items.map((item, itemIdx) => (
                  <a
                    key={itemIdx}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-[var(--border-radius-interactive)] text-sm font-semibold transition-all duration-[var(--motion-fast)] ${
                      item.active
                        ? 'bg-[var(--action-secondary)] text-[var(--action-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="shrink-0">{item.icon}</span>
                    {!collapsed && <span>{item.label}</span>}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer block */}
      {footer && (
        <div className="pt-4 border-t border-[var(--border-default)]">
          {collapsed ? (
            <div className="flex justify-center">{footer}</div>
          ) : (
            <div className="w-full text-left">{footer}</div>
          )}
        </div>
      )}
    </aside>
  );
}
