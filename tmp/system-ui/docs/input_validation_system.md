# Headless Input & Validation System Specification

This document designs a headless, framework-agnostic-logic input primitive with robust sync and async validation capabilities, optimized for performance in large form structures.

---

## 1. Input State Model

An input field's lifecycle is defined by a combination of interaction and validation states.

```
       +---------------------------------------------+
       |                                             |
       v                                             |
+--------------+   Focus   +-----------+  Blur  +----+----+
|     Idle     |---------->|  Focused  |------->| Touched |
+--------------+           +-----------+        +---------+
       |                         |
       | Change                  | Change
       v                         v
+--------------+           +-----------+
|    Dirty     |<----------|   Dirty   |
+--------------+           +-----------+
```

### State Variables:
*   `value`: The current string value of the input.
*   `isFocused`: True when the input currently has focus.
*   `isTouched`: True once the user has clicked/focused and subsequently blurred the input.
*   `isDirty`: True if the input value has changed from its initial value.
*   `validationState`: One of:
    *   `idle`: No validation has run yet, or value matches initial.
    *   `validating`: Async validation is currently executing.
    *   `valid`: Validation succeeded with no errors.
    *   `invalid`: Validation failed; error messages are present.
*   `error`: The descriptive error message (or `null` if valid).

---

## 2. Validation Flow Diagram

The validation engine processes inputs sequentially, executing synchronous validators first to prevent unnecessary network requests before running asynchronous checks.

```mermaid
flowchart TD
    Start[Value Change or Blur] --> SyncCheck{Has Sync Rules?}
    SyncCheck -- Yes --> RunSync[Run Sync Validators]
    RunSync --> SyncPass{Pass?}
    SyncPass -- No --> SetInvalid[Set State: invalid + error]
    SyncPass -- Yes --> AsyncCheck{Has Async Rules?}
    SyncCheck -- No --> AsyncCheck
    
    AsyncCheck -- Yes --> SetValidating[Set State: validating]
    SetValidating --> Debounce[Debounce Timer]
    Debounce --> RunAsync[Execute Async Promise]
    RunAsync --> AsyncPass{Pass?}
    AsyncPass -- No --> SetInvalid
    AsyncPass -- Yes --> SetValid[Set State: valid]
    
    AsyncCheck -- No --> SetValid
```

---

## 3. Hook Architecture

The design exposes two primary hooks:
1.  `useValidation`: A hook managing validation runner state machine (handles debounce, sync/async rules, and race condition prevention).
2.  `useInput`: The main consumer hook mapping values, event handlers, and ARIA descriptors to bind natively to any `<input>` element.

### A. `useValidation` Hook Interface
```typescript
export interface ValidationRule<T> {
  validate: (value: T) => boolean | Promise<boolean>;
  message: string;
}

export interface UseValidationProps<T> {
  rules?: ValidationRule<T>[];
  asyncRules?: ValidationRule<T>[];
  asyncDebounceMs?: number;
  onValidationStateChange?: (state: "idle" | "validating" | "valid" | "invalid", error?: string) => void;
}
```

### B. `useInput` Hook Interface
```typescript
export interface UseInputProps {
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  validateOn?: "change" | "blur" | "submit";
  disabled?: boolean;
  required?: boolean;
  
  // Validation props passed through to useValidation
  validation?: UseValidationProps<string>;
}
```

---

## 4. Accessibility & Error Handling

To support screen readers and conform to WCAG 2.1 AA requirements, the input primitive must automatically assign the following properties:

1.  **`aria-invalid`**: Set to `true` when the input is in an `invalid` state.
2.  **`aria-required`**: Set to `true` if the input is marked as required.
3.  **`aria-describedby`**: Formed dynamically. It links the input element to the ID of the container rendering the error message (e.g. `aria-describedby="input-error-email"`), ensuring screen readers read the error message when focusing the invalid input.
4.  **`aria-busy`**: Set to `true` while async validation is in progress (`validating`).

---

## 5. Implementation Code

Let's write a robust, reusable implementation of the hooks.

### Hook Implementation: `packages/primitives/src/use-input.ts`
```typescript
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

  const asyncTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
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

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    setIsTouched(true);
    if (validateOn === "blur") {
      runValidation(activeValue);
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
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
```
