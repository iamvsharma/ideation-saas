'use client';

import React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { dropdownMenuContentContract, dropdownMenuItemContract } from '../../contracts/dropdown.contract';
import { cn } from '../../utils/cn';

export interface DropdownItem {
  id: string;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export interface DropdownProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: 'start' | 'center' | 'end';
}

/**
 * Dropdown Menu composite component.
 * Uses Radix DropdownMenu for full keyboard control and ARIA support.
 */
export function Dropdown({ trigger, items, align = 'end' }: DropdownProps) {
  return (
    <DropdownMenuPrimitive.Root>
      <DropdownMenuPrimitive.Trigger asChild>
        {trigger}
      </DropdownMenuPrimitive.Trigger>

      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align={align}
          className={cn(dropdownMenuContentContract())}
        >
          {items.map((item) => (
            <DropdownMenuPrimitive.Item
              key={item.id}
              disabled={item.disabled}
              onClick={item.onClick}
              className={cn(dropdownMenuItemContract())}
            >
              {item.icon && <span className="mr-2 shrink-0">{item.icon}</span>}
              <span>{item.label}</span>
            </DropdownMenuPrimitive.Item>
          ))}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}
