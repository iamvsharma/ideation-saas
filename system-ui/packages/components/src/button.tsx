import * as React from "react";
import { Slot, useButton, UseButtonProps } from "@system/primitives";

export interface ButtonProps
  extends UseButtonProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "disabled" | "role"> {
  /** Visual variant style. Defaults to "primary". */
  variant?: "primary" | "secondary" | "danger" | "ghost";
  /** Size variant. Defaults to "medium". */
  size?: "small" | "medium" | "large";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className = "",
      variant = "primary",
      size = "medium",
      asChild = false,
      disabled = false,
      loading = false,
      success = false,
      type = "button",
      onClick,
      role = "button",
      ...props
    },
    ref
  ) => {
    const { buttonProps } = useButton({
      disabled,
      loading,
      success,
      type,
      onClick,
      role,
      asChild,
    });

    const Component = asChild ? Slot : "button";

    // Style maps for variants
    const variantStyles = {
      primary: `
        data-[state=idle]:bg-[var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))] data-[state=idle]:text-[var(--sys-cmp-button-primary-text,var(--sys-sem-color-text-on-solid))]
        data-[state=hover]:bg-[var(--sys-cmp-button-primary-bg-hover,var(--sys-sem-color-brand-primary-hover))] data-[state=hover]:text-[var(--sys-cmp-button-primary-text,var(--sys-sem-color-text-on-solid))]
        data-[state=active]:bg-[var(--sys-cmp-button-primary-bg-active,var(--sys-sem-color-brand-primary-active))] data-[state=active]:text-[var(--sys-cmp-button-primary-text,var(--sys-sem-color-text-on-solid))]
        data-[state=disabled]:bg-[var(--sys-cmp-button-disabled-bg,var(--sys-sem-color-bg-secondary))] data-[state=disabled]:text-[var(--sys-cmp-button-disabled-text,var(--sys-sem-color-text-muted))] data-[state=disabled]:cursor-not-allowed
        data-[state=loading]:bg-[var(--sys-cmp-button-primary-bg-hover,var(--sys-sem-color-brand-primary-hover))] data-[state=loading]:opacity-70 data-[state=loading]:text-[var(--sys-cmp-button-primary-text,var(--sys-sem-color-text-on-solid))] data-[state=loading]:cursor-wait
        data-[state=success]:bg-[var(--sys-sem-color-success)] data-[state=success]:text-[var(--sys-sem-color-text-on-solid,white)] data-[state=success]:cursor-default
      `,
      secondary: `
        data-[state=idle]:bg-[var(--sys-cmp-button-secondary-bg,var(--sys-sem-color-bg-primary))] data-[state=idle]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))] data-[state=idle]:border-[var(--sys-cmp-button-secondary-border,var(--sys-sem-color-border-primary))]
        data-[state=hover]:bg-[var(--sys-cmp-button-secondary-bg-hover,var(--sys-sem-color-bg-secondary))] data-[state=hover]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))] data-[state=hover]:border-[var(--sys-cmp-button-secondary-border,var(--sys-sem-color-border-primary))]
        data-[state=active]:bg-[var(--sys-cmp-button-secondary-bg-active,var(--sys-sem-color-bg-tertiary))] data-[state=active]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))]
        data-[state=disabled]:bg-[var(--sys-cmp-button-disabled-bg,var(--sys-sem-color-bg-secondary))] data-[state=disabled]:text-[var(--sys-cmp-button-disabled-text,var(--sys-sem-color-text-muted))] data-[state=disabled]:border-[var(--sys-cmp-button-disabled-border,var(--sys-sem-color-border-muted))] data-[state=disabled]:cursor-not-allowed
        data-[state=loading]:bg-[var(--sys-cmp-button-secondary-bg,var(--sys-sem-color-bg-primary))] data-[state=loading]:opacity-70 data-[state=loading]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))] data-[state=loading]:border-[var(--sys-cmp-button-secondary-border,var(--sys-sem-color-border-primary))] data-[state=loading]:cursor-wait
        data-[state=success]:bg-[color-mix(in_srgb,var(--sys-sem-color-success)_10%,transparent)] data-[state=success]:text-[var(--sys-sem-color-success)] data-[state=success]:border-[var(--sys-sem-color-success)] data-[state=success]:cursor-default
      `,
      danger: `
        data-[state=idle]:bg-[var(--sys-cmp-button-danger-bg,var(--sys-sem-color-danger))] data-[state=idle]:text-[var(--sys-cmp-button-danger-text,var(--sys-sem-color-text-on-solid))]
        data-[state=hover]:bg-[var(--sys-cmp-button-danger-bg-hover,var(--sys-sem-color-danger-hover))] data-[state=hover]:text-[var(--sys-cmp-button-danger-text,var(--sys-sem-color-text-on-solid))]
        data-[state=active]:bg-[var(--sys-cmp-button-danger-bg-active,hsl(var(--sys-ref-color-red-700)))] data-[state=active]:text-[var(--sys-cmp-button-danger-text,var(--sys-sem-color-text-on-solid))]
        data-[state=disabled]:bg-[var(--sys-cmp-button-disabled-bg,var(--sys-sem-color-bg-secondary))] data-[state=disabled]:text-[var(--sys-cmp-button-disabled-text,var(--sys-sem-color-text-muted))] data-[state=disabled]:cursor-not-allowed
        data-[state=loading]:bg-[var(--sys-cmp-button-danger-bg-hover,var(--sys-sem-color-danger-hover))] data-[state=loading]:opacity-70 data-[state=loading]:text-[var(--sys-cmp-button-danger-text,var(--sys-sem-color-text-on-solid))] data-[state=loading]:cursor-wait
        data-[state=success]:bg-[var(--sys-sem-color-success)] data-[state=success]:text-[var(--sys-sem-color-text-on-solid,white)] data-[state=success]:cursor-default
      `,
      ghost: `
        data-[state=idle]:bg-transparent data-[state=idle]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))]
        data-[state=hover]:bg-[var(--sys-cmp-button-secondary-bg-hover,var(--sys-sem-color-bg-secondary))] data-[state=hover]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))]
        data-[state=active]:bg-[var(--sys-cmp-button-secondary-bg-active,var(--sys-sem-color-bg-tertiary))] data-[state=active]:text-[var(--sys-cmp-button-secondary-text,var(--sys-sem-color-text-primary))]
        data-[state=disabled]:bg-transparent data-[state=disabled]:text-[var(--sys-cmp-button-disabled-text,var(--sys-sem-color-text-muted))] data-[state=disabled]:cursor-not-allowed
        data-[state=loading]:bg-transparent data-[state=loading]:opacity-70 data-[state=loading]:text-[var(--sys-cmp-button-disabled-text,var(--sys-sem-color-text-muted))] data-[state=loading]:cursor-wait
        data-[state=success]:bg-[color-mix(in_srgb,var(--sys-sem-color-success)_10%,transparent)] data-[state=success]:text-[var(--sys-sem-color-success)] data-[state=success]:cursor-default
      `,
    };

    const variantRingStyles = {
      primary: "focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))_20%,transparent)] focus-visible:border-[var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))]",
      secondary: "focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))_20%,transparent)] focus-visible:border-[var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))]",
      danger: "focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-button-danger-bg,var(--sys-sem-color-danger))_20%,transparent)] focus-visible:border-[var(--sys-cmp-button-danger-bg,var(--sys-sem-color-danger))]",
      ghost: "focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))_20%,transparent)] focus-visible:border-[var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))]",
    };

    const sizeStyles = {
      small: "px-3 py-1.5 text-xs font-[var(--sys-cmp-button-font-weight,var(--sys-sem-font-weight-semibold))] rounded-[var(--sys-sem-radius-control-sm)]",
      medium: "px-4 py-2 text-sm font-[var(--sys-cmp-button-font-weight,var(--sys-sem-font-weight-semibold))] rounded-[var(--sys-cmp-button-radius,var(--sys-sem-radius-control))]",
      large: "px-5 py-2.5 text-base font-[var(--sys-cmp-button-font-weight,var(--sys-sem-font-weight-semibold))] rounded-[var(--sys-sem-radius-surface)]",
    };

    const isSuccess = buttonProps["data-state"] === "success";

    return (
      <Component
        ref={ref}
        {...buttonProps}
        {...props}
        className={`
          inline-flex items-center justify-center border border-transparent font-sans tracking-wide transition-all duration-fast ease-interaction select-none
          focus-visible:outline-none focus-visible:ring-4
          ${variantRingStyles[variant]}
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Loading...</span>
          </span>
        ) : (
          <span className="relative flex items-center justify-center w-full h-full">
            <span className={`inline-flex items-center justify-center gap-2 transition-all duration-300 ${
              isSuccess 
                ? "-translate-y-10 opacity-0 scale-75 pointer-events-none" 
                : "translate-y-0 opacity-100 scale-100"
            }`}>
              {children}
            </span>
            <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
              isSuccess 
                ? "opacity-100 scale-100" 
                : "opacity-0 scale-50 pointer-events-none"
            }`}>
              <svg className="h-5 w-5 text-current" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </span>
        )}
      </Component>
    );
  }
);

Button.displayName = "Button";
