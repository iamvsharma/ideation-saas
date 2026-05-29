import * as React from "react";
import { SwitchPrimitive } from "@system/primitives";

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label?: string;
  description?: string;
}

export const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ className = "", label, description, id, ...props }, ref) => {
  const switchId = id || React.useId();
  const descId = React.useId();

  return (
    <div className="flex items-start space-x-3">
      <SwitchPrimitive.Root
        ref={ref}
        id={switchId}
        aria-describedby={description ? descId : undefined}
        className={`peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[var(--sys-cmp-switch-radius,var(--sys-sem-radius-full))] border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sys-cmp-switch-checked-bg,var(--sys-sem-color-brand-primary))] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[var(--sys-cmp-switch-checked-bg,var(--sys-sem-color-brand-primary))] data-[state=unchecked]:bg-[var(--sys-cmp-switch-unchecked-bg,var(--sys-sem-color-bg-tertiary))] ${className}`}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={`pointer-events-none block h-5 w-5 rounded-[var(--sys-cmp-switch-radius,var(--sys-sem-radius-full))] bg-[var(--sys-cmp-switch-thumb-bg,var(--sys-sem-color-bg-primary))] shadow-[var(--sys-sem-shadow-sm)] ring-0 transition-transform duration-200 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0`}
        />
      </SwitchPrimitive.Root>
      
      {(label || description) && (
        <div className="grid gap-1.5 leading-none">
          {label && (
            <label
              htmlFor={switchId}
              className="text-sm font-medium text-[var(--sys-sem-color-text-primary)] peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {label}
            </label>
          )}
          {description && (
            <span id={descId} className="text-xs text-[var(--sys-sem-color-text-muted)]">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

Switch.displayName = SwitchPrimitive.Root.displayName;
