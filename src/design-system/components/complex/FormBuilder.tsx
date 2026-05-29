'use client';

import React from 'react';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { FormField } from '../composite/FormField';
import { Button } from '../base/Button';

export interface FormFieldSchema {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}

export interface FormBuilderProps {
  fields: FormFieldSchema[];
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  onSubmit: (e: React.FormEvent) => void;
  submitLabel?: string;
  loading?: boolean;
}

/**
 * Complex FormBuilder component.
 * Maps array schemas to accessible composite fields.
 * Integrates directly with react-hook-form registries.
 */
export function FormBuilder({
  fields,
  register,
  errors,
  onSubmit,
  submitLabel = 'Submit',
  loading = false,
}: FormBuilderProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 w-full max-w-md text-left">
      {fields.map((field) => {
        const error = errors[field.name];
        const errorText = error ? (error.message as string) || `${field.label} is invalid` : undefined;

        return (
          <FormField
            key={field.name}
            type={field.type || 'text'}
            labelText={field.label}
            placeholder={field.placeholder}
            errorText={errorText}
            state={error ? 'error' : 'default'}
            {...register(field.name, { required: field.required })}
          />
        );
      })}

      <Button type="submit" variant="primary" loading={loading} className="w-full mt-2">
        {submitLabel}
      </Button>
    </form>
  );
}
