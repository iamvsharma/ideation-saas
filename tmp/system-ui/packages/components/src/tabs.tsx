import * as React from "react";
import * as RadixTabsPrimitive from "@radix-ui/react-tabs";
import { useTabs, UseTabsProps, UseTabsResult } from "@system/primitives";

// ==========================================
// 1. HEADLESS TABS COMPONENT (USING useTabs)
// ==========================================

const TabsContext = React.createContext<UseTabsResult | null>(null);

export function useTabsContext() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs compound components must be rendered within a Tabs.Root");
  }
  return context;
}

export interface TabsRootProps extends UseTabsProps {
  children?: React.ReactNode;
  className?: string;
}

export const TabsRoot = React.forwardRef<HTMLDivElement, TabsRootProps>(
  ({ children, className = "", ...props }, ref) => {
    const tabs = useTabs(props);
    const isVertical = tabs.tabListProps["aria-orientation"] === "vertical";
    
    return (
      <TabsContext.Provider value={tabs}>
        <div
          ref={ref}
          className={`flex ${isVertical ? "flex-row gap-8 items-start" : "flex-col gap-4"} ${className}`}
        >
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
TabsRoot.displayName = "Tabs.Root";

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ children, className = "", ...props }, ref) => {
    const { tabListProps } = useTabsContext();
    const isVertical = tabListProps["aria-orientation"] === "vertical";
    
    return (
      <div
        ref={ref}
        {...tabListProps}
        {...props}
        className={`
          flex shrink-0 border-[var(--sys-sem-color-border-primary)]
          ${isVertical ? "flex-col border-r space-y-1 pr-4 items-start text-left min-w-[200px]" : "flex-row border-b space-x-2 pb-px items-center w-full"}
          ${className}
        `}
      >
        {children}
      </div>
    );
  }
);
TabsList.displayName = "Tabs.List";

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  disabled?: boolean;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, disabled, children, className = "", ...props }, ref) => {
    const { getTriggerProps } = useTabsContext();
    const triggerProps = getTriggerProps(value, { disabled });
    
    return (
      <button
        ref={ref}
        {...triggerProps}
        {...props}
        className={`
          inline-flex items-center justify-center font-medium text-sm transition-all duration-200 outline-none select-none px-4 py-2 rounded-[var(--sys-cmp-tabs-trigger-radius,var(--sys-sem-radius-control-sm))]
          focus-visible:ring-2 focus-visible:ring-[var(--sys-sem-color-brand-primary)] focus-visible:ring-offset-2
          disabled:cursor-not-allowed disabled:opacity-50
          data-[orientation=horizontal]:border-b-2 data-[orientation=horizontal]:rounded-t-[var(--sys-cmp-tabs-trigger-radius,var(--sys-sem-radius-control-sm))] data-[orientation=horizontal]:rounded-b-none data-[orientation=horizontal]:-mb-[2px]
          data-[orientation=vertical]:border-r-2 data-[orientation=vertical]:rounded-l-[var(--sys-cmp-tabs-trigger-radius,var(--sys-sem-radius-control-sm))] data-[orientation=vertical]:rounded-r-none data-[orientation=vertical]:-mr-[17px] data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start
          
          data-[state=active]:border-[var(--sys-sem-color-brand-primary)] data-[state=active]:text-[var(--sys-cmp-tabs-trigger-active-text,var(--sys-sem-color-brand-primary))] data-[state=active]:bg-[var(--sys-cmp-tabs-trigger-active-bg,var(--sys-sem-color-bg-secondary))]
          data-[state=inactive]:border-transparent data-[state=inactive]:text-[var(--sys-cmp-tabs-trigger-inactive-text,var(--sys-sem-color-text-muted))] hover:data-[state=inactive]:text-[var(--sys-sem-color-text-primary)] hover:data-[state=inactive]:bg-[var(--sys-sem-color-bg-secondary)]
          ${className}
        `}
      >
        {children}
      </button>
    );
  }
);
TabsTrigger.displayName = "Tabs.Trigger";

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, children, className = "", ...props }, ref) => {
    const { getPanelProps } = useTabsContext();
    const panelProps = getPanelProps(value);
    
    return (
      <div
        ref={ref}
        {...panelProps}
        {...props}
        className={`
          flex-1 transition-opacity duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sys-sem-color-brand-primary)] focus-visible:ring-offset-2 rounded-[var(--sys-sem-radius-control)]
          data-[state=active]:opacity-100 data-[state=inactive]:opacity-0 data-[state=inactive]:pointer-events-none data-[state=inactive]:hidden
          ${className}
        `}
      >
        {children}
      </div>
    );
  }
);
TabsContent.displayName = "Tabs.Content";

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
};

// ==========================================
// 2. RADIX UI TABS COMPONENT WRAPPER
// ==========================================

export const RadixTabs = {
  Root: React.forwardRef<React.ElementRef<typeof RadixTabsPrimitive.Root>, React.ComponentPropsWithoutRef<typeof RadixTabsPrimitive.Root>>(
    ({ className = "", children, ...props }, ref) => {
      const isVertical = props.orientation === "vertical";
      return (
        <RadixTabsPrimitive.Root
          ref={ref}
          {...props}
          className={`flex ${isVertical ? "flex-row gap-8 items-start" : "flex-col gap-4"} ${className}`}
        >
          {children}
        </RadixTabsPrimitive.Root>
      );
    }
  ),
  List: React.forwardRef<React.ElementRef<typeof RadixTabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof RadixTabsPrimitive.List>>(
    ({ className = "", children, ...props }, ref) => {
      return (
        <RadixTabsPrimitive.List
          ref={ref}
          {...props}
          className={`
            flex shrink-0 border-[var(--sys-sem-color-border-primary)]
            data-[orientation=vertical]:flex-col data-[orientation=vertical]:border-r data-[orientation=vertical]:space-y-1 data-[orientation=vertical]:pr-4 data-[orientation=vertical]:items-start data-[orientation=vertical]:text-left data-[orientation=vertical]:min-w-[200px]
            data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:border-b data-[orientation=horizontal]:space-x-2 data-[orientation=horizontal]:pb-px data-[orientation=horizontal]:items-center data-[orientation=horizontal]:w-full
            ${className}
          `}
        >
          {children}
        </RadixTabsPrimitive.List>
      );
    }
  ),
  Trigger: React.forwardRef<React.ElementRef<typeof RadixTabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof RadixTabsPrimitive.Trigger>>(
    ({ className = "", children, ...props }, ref) => {
      return (
        <RadixTabsPrimitive.Trigger
          ref={ref}
          {...props}
          className={`
            inline-flex items-center justify-center font-medium text-sm transition-all duration-200 outline-none select-none px-4 py-2 rounded-[var(--sys-cmp-tabs-trigger-radius,var(--sys-sem-radius-control-sm))]
            focus-visible:ring-2 focus-visible:ring-[var(--sys-sem-color-brand-primary)] focus-visible:ring-offset-2
            disabled:cursor-not-allowed disabled:opacity-50
            data-[orientation=horizontal]:border-b-2 data-[orientation=horizontal]:rounded-t-[var(--sys-cmp-tabs-trigger-radius,var(--sys-sem-radius-control-sm))] data-[orientation=horizontal]:rounded-b-none data-[orientation=horizontal]:-mb-[2px]
            data-[orientation=vertical]:border-r-2 data-[orientation=vertical]:rounded-l-[var(--sys-cmp-tabs-trigger-radius,var(--sys-sem-radius-control-sm))] data-[orientation=vertical]:rounded-r-none data-[orientation=vertical]:-mr-[17px] data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start
            
            data-[state=active]:border-[var(--sys-sem-color-brand-primary)] data-[state=active]:text-[var(--sys-cmp-tabs-trigger-active-text,var(--sys-sem-color-brand-primary))] data-[state=active]:bg-[var(--sys-cmp-tabs-trigger-active-bg,var(--sys-sem-color-bg-secondary))]
            data-[state=inactive]:border-transparent data-[state=inactive]:text-[var(--sys-cmp-tabs-trigger-inactive-text,var(--sys-sem-color-text-muted))] hover:data-[state=inactive]:text-[var(--sys-sem-color-text-primary)] hover:data-[state=inactive]:bg-[var(--sys-sem-color-bg-secondary)]
            ${className}
          `}
        >
          {children}
        </RadixTabsPrimitive.Trigger>
      );
    }
  ),
  Content: React.forwardRef<React.ElementRef<typeof RadixTabsPrimitive.Content>, React.ComponentPropsWithoutRef<typeof RadixTabsPrimitive.Content>>(
    ({ className = "", children, ...props }, ref) => {
      return (
        <RadixTabsPrimitive.Content
          ref={ref}
          {...props}
          className={`
            flex-1 transition-opacity duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sys-sem-color-brand-primary)] focus-visible:ring-offset-2 rounded-[var(--sys-sem-radius-control)]
            data-[state=active]:opacity-100 data-[state=inactive]:opacity-0
            ${className}
          `}
        >
          {children}
        </RadixTabsPrimitive.Content>
      );
    }
  ),
};
