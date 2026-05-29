# Headless Button Primitive (State Machine Design)

This document designs a headless button primitive using a state machine model, ensuring reliable interaction states (idle, hover, active, disabled, loading) and proper ARIA mappings.

---

## 1. State Machine Diagram

```mermaid
stateDiagram-v2
    [*] --> Idle
    
    Idle --> Hover: MOUSE_ENTER
    Hover --> Idle: MOUSE_LEAVE
    
    Idle --> Active: MOUSE_DOWN / KEY_DOWN(Space/Enter)
    Hover --> Active: MOUSE_DOWN
    
    Active --> Hover: MOUSE_UP
    Active --> Idle: MOUSE_LEAVE
    
    Idle --> Disabled: SET_DISABLED(true)
    Hover --> Disabled: SET_DISABLED(true)
    Active --> Disabled: SET_DISABLED(true)
    
    Idle --> Loading: SET_LOADING(true)
    Hover --> Loading: SET_LOADING(true)
    Active --> Loading: SET_LOADING(true)
    
    Disabled --> Idle: SET_DISABLED(false)
    Loading --> Idle: SET_LOADING(false)
```

---

## 2. State Transitions Table

| Source State | Event | Target State | Action / Side Effect |
| :--- | :--- | :--- | :--- |
| **Idle** | `MOUSE_ENTER` | **Hover** | Trigger onHoverStart |
| **Hover** | `MOUSE_LEAVE` | **Idle** | Trigger onHoverEnd |
| **Hover** / **Idle** | `MOUSE_DOWN` | **Active** | Trigger onPressStart |
| **Active** | `MOUSE_UP` | **Hover** | Trigger onPressEnd, trigger onClick |
| **Active** | `MOUSE_LEAVE` | **Idle** | Trigger onPressCancel |
| **Any (except Disabled)**| `SET_DISABLED(true)` | **Disabled** | Revoke interactive listeners, set `tabIndex="-1"` |
| **Any (except Loading)** | `SET_LOADING(true)` | **Loading** | Prevent click actions, set `aria-busy="true"` |

---

## 3. Hook Design: `useButton`

Below is the design and execution code for our headless `useButton` hook. It handles mouse and keyboard interactions framework-agnostically, outputting correct ARIA props and event handlers:

```typescript
import * as React from "react";

export interface UseButtonProps {
  /** Renders the button as disabled. */
  disabled?: boolean;
  /** Renders the button in a loading state. */
  loading?: boolean;
  /** Type of the HTML button element. Defaults to "button". */
  type?: "button" | "submit" | "reset";
  /** Click handler. */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** Custom ARIA role. Defaults to "button". */
  role?: string;
  /** Polymorphic slot composition marker (Radix-like). */
  asChild?: boolean;
}

export interface UseButtonResult {
  /** Props to spread onto the button node. */
  buttonProps: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    "data-state": "idle" | "hover" | "active" | "disabled" | "loading";
    "aria-busy"?: boolean;
  };
}

export function useButton(props: UseButtonProps): UseButtonResult {
  const {
    disabled = false,
    loading = false,
    type = "button",
    onClick,
    role = "button",
    asChild = false,
  } = props;

  const [state, setState] = React.useState<"idle" | "hover" | "active" | "disabled" | "loading">("idle");

  // Sync disabled/loading properties with the state machine
  React.useEffect(() => {
    if (disabled) {
      setState("disabled");
    } else if (loading) {
      setState("loading");
    } else {
      setState("idle");
    }
  }, [disabled, loading]);

  const isDisabled = disabled || loading;

  const handleMouseEnter = () => {
    if (isDisabled) return;
    setState("hover");
  };

  const handleMouseLeave = () => {
    if (isDisabled) return;
    setState("idle");
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    setState("active");
  };

  const handleMouseUp = () => {
    if (isDisabled) return;
    setState("hover");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return;
    if (e.key === " " || e.key === "Enter") {
      setState("active");
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return;
    if (e.key === " " || e.key === "Enter") {
      setState("hover");
    }
  };

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onClick?.(e);
  };

  return {
    buttonProps: {
      type: asChild ? undefined : type,
      role: role,
      disabled: disabled, // standard disabled attribute
      "aria-disabled": isDisabled ? true : undefined,
      "aria-busy": loading ? true : undefined,
      "data-state": state,
      tabIndex: isDisabled ? -1 : 0,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onMouseDown: handleMouseDown,
      onMouseUp: handleMouseUp,
      onKeyDown: handleKeyDown,
      onKeyUp: handleKeyUp,
      onClick: handleButtonClick,
    },
  };
}
```

---

## 4. ARIA Integration

*   **`aria-disabled`**: Used alongside the native `disabled` attribute to signal screen readers that the action is not interactive, while keeping focus accessible if needed.
*   **`aria-busy`**: When the state is `loading`, `aria-busy="true"` tells screen readers that the button is currently performing a background task.
*   **`role="button"`**: Enforces semantic element behavior even if the consumer elects to render the button wrapper as a `div` or `a` tag (e.g. during polymorphic `asChild` composition).

---

## 5. Example Usage

```tsx
import * as React from "react";
import { useButton, UseButtonProps } from "./useButton";

export const Button = React.forwardRef<HTMLButtonElement, UseButtonProps & React.HTMLAttributes<HTMLButtonElement>>(
  ({ children, className = "", ...props }, ref) => {
    const { buttonProps } = useButton(props);

    return (
      <button
        ref={ref}
        {...buttonProps}
        className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
          data-[state=idle]:bg-blue-600 data-[state=idle]:text-white
          data-[state=hover]:bg-blue-700 data-[state=hover]:text-white
          data-[state=active]:bg-blue-800 data-[state=active]:text-white
          data-[state=disabled]:bg-gray-100 data-[state=disabled]:text-gray-400 data-[state=disabled]:cursor-not-allowed
          data-[state=loading]:bg-blue-300 data-[state=loading]:text-blue-50 data-[state=loading]:cursor-wait
          ${className}
        `}
      >
        {props.loading ? "Loading..." : children}
      </button>
    );
  }
);
Button.displayName = "Button";
```
