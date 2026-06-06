'use client';

import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { modalOverlayContract, modalContentContract } from '../../contracts/modal.contract';
import { cn } from '../../utils/cn';

export interface ModalProps {
  isOpen: boolean;
  onClose: (open: boolean) => void;
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Accessible Modal dialog composite component.
 * Uses Radix Dialog internally for full keyboard accessibility, and styled with modal contracts.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = 'md',
  children,
}: ModalProps) {
  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={onClose}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className={cn(modalOverlayContract())} />
        <DialogPrimitive.Content className={cn(modalContentContract({ size }))}>
          {/* Header block */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="space-y-1 text-left">
              {title && (
                <DialogPrimitive.Title className="text-[var(--text-heading-size)] font-bold text-[var(--text-primary)]">
                  {title}
                </DialogPrimitive.Title>
              )}
              {description && (
                <DialogPrimitive.Description className="text-[var(--text-caption-size)] text-[var(--text-muted)]">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--text-primary)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--action-primary)]/40 cursor-pointer">
              <X className="h-4 w-4" />
            </DialogPrimitive.Close>
          </div>
          
          {/* Main content body */}
          <div className="text-left">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
