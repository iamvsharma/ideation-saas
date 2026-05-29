import * as React from "react";

export interface ValidationRule<T> {
  validate: (value: T) => boolean | Promise<boolean>;
  message: string;
}

export interface UseValidationProps {
  rules?: ValidationRule<string>[];
  asyncRules?: ValidationRule<string>[];
  asyncDebounceMs?: number;
}

export type ValidationState = "idle" | "validating" | "valid" | "invalid";

export interface UseInputProps {
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  validateOn?: "change" | "blur";
  disabled?: boolean;
  required?: boolean;
  validation?: UseValidationProps;
}

export interface UseInputResult {
  value: string;
  isFocused: boolean;
  isTouched: boolean;
  isDirty: boolean;
  validationState: ValidationState;
  error: string | null;
  inputProps: {
    value: string;
    disabled: boolean;
    "aria-invalid": boolean;
    "aria-required": boolean;
    "aria-busy": boolean;
    "aria-describedby": string | undefined;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
    onFocus: (e: React.FocusEvent<HTMLInputElement>) => void;
  };
  setError: (msg: string | null) => void;
  validate: () => Promise<boolean>;
  reset: () => void;
}

export function useInput({
  defaultValue = "",
  value: controlledValue,
  onChange,
  validateOn = "change",
  disabled = false,
  required = false,
  validation = {},
}: UseInputProps = {}): UseInputResult {
  const isControlled = controlledValue !== undefined;
  
  // Local state for uncontrolled input
  const [localValue, setLocalValue] = React.useState(defaultValue);
  const activeValue = isControlled ? controlledValue : localValue;
  
  const [isFocused, setIsFocused] = React.useState(false);
  const [isTouched, setIsTouched] = React.useState(false);
  const [isDirty, setIsDirty] = React.useState(false);
  
  const [validationState, setValidationState] = React.useState<ValidationState>("idle");
  const [error, setErrorState] = React.useState<string | null>(null);

  const asyncTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const asyncVersionRef = React.useRef(0);

  // Generate unique IDs for accessibility description linking
  const errorId = React.useId();

  const setError = React.useCallback((msg: string | null) => {
    setErrorState(msg);
    setValidationState(msg ? "invalid" : "valid");
  }, []);

  const runValidation = React.useCallback(
    async (val: string): Promise<boolean> => {
      // Clear any pending async timeouts
      if (asyncTimeoutRef.current) {
        clearTimeout(asyncTimeoutRef.current);
      }

      // 1. Check Required field validation
      if (required && !val.trim()) {
        setError("This field is required.");
        return false;
      }

      // 2. Synchronous Rules Validation
      if (validation.rules) {
        for (const rule of validation.rules) {
          const isValid = rule.validate(val);
          if (!isValid) {
            setError(rule.message);
            return false;
          }
        }
      }

      // 3. Asynchronous Rules Validation
      if (validation.asyncRules && validation.asyncRules.length > 0) {
        setValidationState("validating");
        const currentVersion = ++asyncVersionRef.current;
        const debounceMs = validation.asyncDebounceMs ?? 300;

        return new Promise<boolean>((resolve) => {
          asyncTimeoutRef.current = setTimeout(async () => {
            try {
              for (const rule of validation.asyncRules!) {
                const isValid = await rule.validate(val);
                
                // Guard: check if component has started a newer validation process
                if (currentVersion !== asyncVersionRef.current) {
                  resolve(false);
                  return;
                }

                if (!isValid) {
                  setError(rule.message);
                  resolve(false);
                  return;
                }
              }

              if (currentVersion === asyncVersionRef.current) {
                setErrorState(null);
                setValidationState("valid");
                resolve(true);
              }
            } catch (err) {
              if (currentVersion === asyncVersionRef.current) {
                setError("Validation service is currently unavailable.");
                resolve(false);
              }
            }
          }, debounceMs);
        });
      }

      setErrorState(null);
      setValidationState("valid");
      return true;
    },
    [required, validation, setError]
  );

  // Validate on value updates if configured
  React.useEffect(() => {
    if (validateOn === "change" && isDirty) {
      runValidation(activeValue);
    }
  }, [activeValue, validateOn, isDirty, runValidation]);

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value;
    setIsDirty(true);

    if (!isControlled) {
      setLocalValue(nextVal);
    }
    if (onChange) {
      onChange(nextVal);
    }
  };

  const handleBlur = (_e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    setIsTouched(true);
    if (validateOn === "blur") {
      runValidation(activeValue);
    }
  };

  const handleFocus = (_e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
  };

  const reset = React.useCallback(() => {
    if (!isControlled) {
      setLocalValue(defaultValue);
    }
    setIsDirty(false);
    setIsTouched(false);
    setIsFocused(false);
    setErrorState(null);
    setValidationState("idle");
    if (asyncTimeoutRef.current) {
      clearTimeout(asyncTimeoutRef.current);
    }
  }, [defaultValue, isControlled]);

  return {
    value: activeValue,
    isFocused,
    isTouched,
    isDirty,
    validationState,
    error,
    inputProps: {
      value: activeValue,
      disabled,
      "aria-invalid": validationState === "invalid",
      "aria-required": required,
      "aria-busy": validationState === "validating",
      "aria-describedby": error ? errorId : undefined,
      onChange: handleValueChange,
      onBlur: handleBlur,
      onFocus: handleFocus,
    },
    setError,
    validate: () => runValidation(activeValue),
    reset,
  };
}
