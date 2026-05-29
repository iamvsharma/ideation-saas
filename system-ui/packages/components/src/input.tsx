import * as React from "react";
import { useInput, UseInputProps } from "@system/primitives";

export interface InputProps
  extends Omit<UseInputProps, "onChange">,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "disabled" | "required" | "onChange"> {
  /** Text label displaying above the input. */
  label?: string;
  /** Explanatory helper text displaying below the input. */
  helperText?: string;
  /** Size variant. Defaults to "medium". */
  sizeVariant?: "small" | "medium" | "large";
  /** Callback for value changes. */
  onChange?: (value: string) => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      sizeVariant = "medium",
      defaultValue,
      value,
      onChange,
      validateOn = "change",
      disabled = false,
      required = false,
      validation,
      className = "",
      id,
      ...props
    },
    ref
  ) => {
    const { inputProps, validationState, error } = useInput({
      defaultValue,
      value,
      onChange,
      validateOn,
      disabled,
      required,
      validation,
    });

    const inputId = id || React.useId();
    const helperId = React.useId();
    const errorId = inputProps["aria-describedby"];

    // Merge helperText ID and errorId into aria-describedby
    const describedBy = [
      helperText ? helperId : undefined,
      errorId,
    ]
      .filter(Boolean)
      .join(" ");

    const sizeStyles = {
      small: "px-3 py-1.5 text-xs rounded-[var(--sys-sem-radius-control-sm)]",
      medium: "px-4 py-2 text-sm rounded-[var(--sys-cmp-input-radius,var(--sys-sem-radius-control))]",
      large: "px-5 py-2.5 text-base rounded-[var(--sys-sem-radius-surface)]",
    };

    const stateRingStyles = {
      idle: "border-[var(--sys-cmp-input-border-idle,var(--sys-sem-color-border-primary))] focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-input-border-focus,var(--sys-sem-color-brand-primary))_20%,transparent)] focus-visible:border-[var(--sys-cmp-input-border-focus,var(--sys-sem-color-brand-primary))]",
      validating: "border-[var(--sys-cmp-input-border-idle,var(--sys-sem-color-border-primary))] focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-input-border-focus,var(--sys-sem-color-brand-primary))_20%,transparent)] focus-visible:border-[var(--sys-cmp-input-border-focus,var(--sys-sem-color-brand-primary))]",
      valid: "border-[var(--sys-cmp-input-border-valid,var(--sys-sem-color-success))] focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-input-border-valid,var(--sys-sem-color-success))_20%,transparent)] focus-visible:border-[var(--sys-cmp-input-border-valid,var(--sys-sem-color-success))]",
      invalid: "border-[var(--sys-cmp-input-border-error,var(--sys-sem-color-danger))] focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-input-border-error,var(--sys-sem-color-danger))_20%,transparent)] focus-visible:border-[var(--sys-cmp-input-border-error,var(--sys-sem-color-danger))]",
    };

    return (
      <div className={`flex flex-col space-y-1.5 w-full font-sans ${disabled ? "opacity-50" : ""}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-semibold text-[var(--sys-sem-color-text-primary)] tracking-wide select-none"
          >
            {label}
            {required && <span className="text-[var(--sys-sem-color-danger)] ml-0.5">*</span>}
          </label>
        )}

        <div className="relative flex items-center w-full">
          <input
            ref={ref}
            id={inputId}
            {...inputProps}
            {...props}
            aria-describedby={describedBy || undefined}
            className={`
              w-full border bg-[var(--sys-cmp-input-bg,var(--sys-sem-color-bg-primary))] text-[var(--sys-cmp-input-text,var(--sys-sem-color-text-primary))] placeholder-[var(--sys-cmp-input-placeholder,var(--sys-sem-color-text-muted))] tracking-normal transition-all duration-150 outline-none
              focus-visible:outline-none focus-visible:ring-4
              ${sizeStyles[sizeVariant]}
              ${stateRingStyles[validationState]}
              ${validationState !== "idle" ? "pr-10" : ""}
              ${className}
            `}
          />

          {/* Validation Indicators */}
          {validationState !== "idle" && (
            <div className="absolute right-3 flex items-center pointer-events-none">
              {validationState === "validating" && (
                <svg className="animate-spin h-4 w-4 text-[var(--sys-sem-color-brand-primary)]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              )}
              {validationState === "valid" && (
                <svg className="h-4 w-4 text-[var(--sys-sem-color-success)]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
              {validationState === "invalid" && (
                <svg className="h-4 w-4 text-[var(--sys-sem-color-danger)]" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              )}
            </div>
          )}
        </div>

        {/* Error message */}
        {error && (
          <span
            id={errorId}
            className="text-xs font-medium text-[var(--sys-sem-color-danger)] transition-all duration-150"
            role="alert"
          >
            {error}
          </span>
        )}

        {/* Helper/Description Text */}
        {!error && helperText && (
          <span id={helperId} className="text-xs text-[var(--sys-sem-color-text-muted)]">
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
