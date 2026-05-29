import * as React from "react";
import { DialogPrimitive } from "@system/primitives";

export const Drawer = DialogPrimitive.Root;
export const DrawerTrigger = DialogPrimitive.Trigger;
export const DrawerPortal = DialogPrimitive.Portal;
export const DrawerClose = DialogPrimitive.Close;

export interface DrawerOverlayProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> {
  className?: string;
}

export const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  DrawerOverlayProps
>(({ className = "", ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={`fixed inset-0 z-50 bg-[var(--sys-cmp-dialog-overlay-bg,rgba(0,0,0,0.4))] backdrop-blur-[var(--sys-cmp-dialog-overlay-blur,4px)] transition-opacity duration-300 data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out ${className}`}
    {...props}
  />
));
DrawerOverlay.displayName = "DrawerOverlay";

export interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeClasses = {
  sm: "max-w-md",    // 28rem
  md: "max-w-xl",    // 36rem
  lg: "max-w-3xl",    // 48rem
  xl: "max-w-5xl",    // 64rem
  full: "max-w-full"
};

export const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DrawerContentProps
>(({ className = "", children, size = "md", ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={`fixed right-0 top-0 bottom-0 z-50 h-full w-full border-l border-[var(--sys-cmp-drawer-border,var(--sys-sem-color-border-primary))] bg-[var(--sys-cmp-drawer-bg,var(--sys-sem-color-bg-primary))] p-[var(--sys-cmp-drawer-padding,var(--sys-sem-space-panel))] shadow-[var(--sys-cmp-drawer-shadow,var(--sys-sem-shadow-flyout))] transition-transform duration-300 ease-in-out data-[state=open]:animate-slide-in data-[state=closed]:animate-slide-out sm:${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="absolute right-4 top-4 rounded-[var(--sys-sem-radius-control-sm)] opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[var(--sys-sem-color-brand-primary)] focus:ring-offset-2 disabled:pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = "DrawerContent";

export const DrawerHeader = ({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`flex flex-col space-y-1.5 text-left border-b border-[var(--sys-cmp-drawer-border,var(--sys-sem-color-border-primary))] pb-4 mb-4 ${className}`}
    {...props}
  />
);
DrawerHeader.displayName = "DrawerHeader";

export const DrawerFooter = ({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`mt-auto flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 border-t border-[var(--sys-cmp-drawer-border,var(--sys-sem-color-border-primary))] pt-4 ${className}`}
    {...props}
  />
);
DrawerFooter.displayName = "DrawerFooter";

export const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className = "", ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={`text-lg font-semibold leading-none tracking-tight text-[var(--sys-cmp-dialog-title-text,var(--sys-sem-color-text-primary))] ${className}`}
    {...props}
  />
));
DrawerTitle.displayName = "DrawerTitle";

export const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className = "", ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={`text-sm text-[var(--sys-cmp-dialog-description-text,var(--sys-sem-color-text-muted))] ${className}`}
    {...props}
  />
));
DrawerDescription.displayName = "DrawerDescription";
