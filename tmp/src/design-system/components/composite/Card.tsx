'use client';

import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { type VariantProps } from 'class-variance-authority';
import {
  cardContract,
  cardHeaderContract,
  cardTitleContract,
  cardDescriptionContract,
  cardContentContract,
  cardFooterContract,
} from '../../contracts/card.contract';
import { cn } from '../../utils/cn';

// Create a context to share padding configurations with subcomponents
interface CardContextValue {
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const CardContext = React.createContext<CardContextValue>({});

// Root Card Component
export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardContract> {
  asChild?: boolean;
}

const CardRoot = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, radius, padding, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : 'div';
    
    // Default root element padding to 'none' to avoid double-padding with subcomponents
    const rootPadding = padding ?? 'none';
    
    // Default context padding for subcomponents to 'md' if not specified
    let contextPadding: 'none' | 'sm' | 'md' | 'lg' = 'md';
    if (padding === 'none' || padding === 'sm' || padding === 'md' || padding === 'lg') {
      contextPadding = padding;
    }

    return (
      <CardContext.Provider value={{ padding: contextPadding }}>
        <Component
          ref={ref}
          className={cn(cardContract({ variant, radius, padding: rootPadding }), className)}
          {...props}
        />
      </CardContext.Provider>
    );
  }
);
CardRoot.displayName = 'Card';

// Card Header Component
export interface CardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeaderContract> {
  asChild?: boolean;
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, padding, asChild = false, ...props }, ref) => {
    const { padding: contextPadding } = React.useContext(CardContext);
    const Component = asChild ? Slot : 'div';
    return (
      <Component
        ref={ref}
        className={cn(cardHeaderContract({ padding: padding ?? contextPadding }), className)}
        {...props}
      />
    );
  }
);
CardHeader.displayName = 'Card.Header';

// Card Title Component
export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  asChild?: boolean;
}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : 'h3';
    return (
      <Component
        ref={ref}
        className={cn(cardTitleContract(), className)}
        {...props}
      />
    );
  }
);
CardTitle.displayName = 'Card.Title';

// Card Description Component
export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
  asChild?: boolean;
}

const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : 'p';
    return (
      <Component
        ref={ref}
        className={cn(cardDescriptionContract(), className)}
        {...props}
      />
    );
  }
);
CardDescription.displayName = 'Card.Description';

// Card Content Component
export interface CardContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardContentContract> {
  asChild?: boolean;
}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, padding, asChild = false, ...props }, ref) => {
    const { padding: contextPadding } = React.useContext(CardContext);
    const Component = asChild ? Slot : 'div';
    return (
      <Component
        ref={ref}
        className={cn(cardContentContract({ padding: padding ?? contextPadding }), className)}
        {...props}
      />
    );
  }
);
CardContent.displayName = 'Card.Content';

// Card Footer Component
export interface CardFooterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardFooterContract> {
  asChild?: boolean;
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, padding, asChild = false, ...props }, ref) => {
    const { padding: contextPadding } = React.useContext(CardContext);
    const Component = asChild ? Slot : 'div';
    return (
      <Component
        ref={ref}
        className={cn(cardFooterContract({ padding: padding ?? contextPadding }), className)}
        {...props}
      />
    );
  }
);
CardFooter.displayName = 'Card.Footer';

// Export compound component
export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});


