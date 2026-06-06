import React from 'react';
import { Text } from '../Typography/Text';
import { Heading } from '../Typography/Heading';

import { cn } from '../../utils/cn';

export interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

/**
 * Composite PageHeader component.
 * Standardizes title layout, subtitle descriptions, and page-level action headers.
 */
export const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ className, title, description, actions, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full",
          className
        )}
        {...props}
      >
        <div className="space-y-1">
          <Heading
            as="h1"
            className="text-[var(--text-primary)]"
          >
            {title}
          </Heading>
          {description && (
            <Text
              variant="caption"
              className="text-sm text-[var(--text-muted)] font-medium"
            >
              {description}
            </Text>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-3 shrink-0">
            {actions}
          </div>
        )}
      </div>
    );
  }
);

PageHeader.displayName = 'PageHeader';
