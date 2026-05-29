'use client';

import React from 'react';
import { Input, type InputProps } from '../base/Input';
import { Text } from '../Typography/Text';


export interface FormFieldProps extends InputProps {
  labelText?: string;
  errorText?: string;
}

/**
 * Composite FormField component.
 * Composes Base Input, Base Text (Label/Error) into a single form row helper.
 */
export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  ({ labelText, errorText, state, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        <Input
          ref={ref}
          labelText={labelText}
          errorText={errorText}
          state={state}
          {...props}
        />
      </div>
    );
  }
);

FormField.displayName = 'FormField';
