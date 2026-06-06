'use client';

import React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { inputContract } from '../../contracts/input.contract';
import { cn } from '../../utils/cn';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputContract> {
  errorText?: string;
  labelText?: string;
}

/**
 * Pure presentation text input.
 * Relies on the inputContract for standard layouts and focus behaviors.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, state, errorText, labelText, id, ...props }, ref) => {
    const reactId = React.useId();
    const inputId = id || reactId;
    const isError = state === 'error' || !!errorText;
    const computedState = isError ? 'error' : state || 'default';

    return (
      <div className="w-full flex flex-col gap-1 text-left">
        {labelText && (
          <label
            htmlFor={inputId}
            className="text-[var(--text-label-size)] font-bold text-[var(--text-muted)] uppercase tracking-wider select-none pl-1"
          >
            {labelText}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          aria-invalid={isError}
          aria-describedby={isError ? `${inputId}-error` : undefined}
          className={cn(inputContract({ size, state: computedState }), className)}
          {...props}
        />
        {isError && errorText && (
          <span
            id={`${inputId}-error`}
            role="alert"
            className="text-[var(--text-caption-size)] font-semibold text-[var(--state-error)] pl-1"
          >
            {errorText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
