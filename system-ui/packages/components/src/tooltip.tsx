import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

export const TooltipProvider = TooltipPrimitive.Provider;

export interface TooltipProps extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Root> {}

export const Tooltip: React.FC<TooltipProps> = ({ children, delayDuration = 300, ...props }) => {
  return (
    <TooltipPrimitive.Root delayDuration={delayDuration} {...props}>
      {children}
    </TooltipPrimitive.Root>
  );
};

export const TooltipTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Trigger>
>(({ className = "", children, ...props }, ref) => {
  return (
    <TooltipPrimitive.Trigger
      ref={ref}
      className={`outline-none cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </TooltipPrimitive.Trigger>
  );
});
TooltipTrigger.displayName = "TooltipTrigger";

export interface TooltipContentProps extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content> {
  showArrow?: boolean;
}

export const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className = "", children, sideOffset = 4, showArrow = true, ...props }, ref) => {
    return (
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          ref={ref}
          sideOffset={sideOffset}
          className={`
            z-50 overflow-hidden rounded-[var(--sys-cmp-tooltip-radius,var(--sys-sem-radius-control-sm))] bg-[var(--sys-cmp-tooltip-bg,var(--sys-sem-color-text-primary))] px-3 py-1.5 text-xs text-[var(--sys-cmp-tooltip-text,var(--sys-sem-color-bg-primary))] shadow-[var(--sys-cmp-tooltip-shadow,var(--sys-sem-shadow-sm))] animate-in fade-in-0 zoom-in-95 font-sans select-none
            data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95
            data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2
            data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2
            ${className}
          `}
          {...props}
        >
          {children}
          {showArrow && (
            <TooltipPrimitive.Arrow className="fill-[var(--sys-cmp-tooltip-bg,var(--sys-sem-color-text-primary))]" width={8} height={4} />
          )}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    );
  }
);
TooltipContent.displayName = "TooltipContent";
