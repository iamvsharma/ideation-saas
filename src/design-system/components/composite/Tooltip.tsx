'use client';

import React from 'react';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { tooltipContentContract } from '../../contracts/tooltip.contract';
import { cn } from '../../utils/cn';

export interface TooltipProps {
  children: React.ReactNode;
  content: string;
  delayDuration?: number;
}

/**
 * Accessibly wrapped Tooltip composite component.
 */
export function Tooltip({ children, content, delayDuration = 300 }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider>
      <TooltipPrimitive.Root delayDuration={delayDuration}>
        <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            sideOffset={4}
            className={cn(tooltipContentContract())}
          >
            {content}
            <TooltipPrimitive.Arrow className="fill-[var(--text-primary)]" />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
