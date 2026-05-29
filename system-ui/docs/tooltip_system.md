# Headless Tooltip Specification

This specification designs a headless Tooltip primitive optimized for micro-interactions, accessibility compliance (WCAG 2.1 AA), and seamless integration with Radix Tooltip.

---

## 1. Behavior Model

Tooltips are transient informational overlays. Their lifecycle is triggered by hover (pointer) or focus (keyboard) events on a target element.

```
       +---------------------------------------------+
       |                                             |
       v                                             |
+--------------+    Hover (300ms Delay) /     +------+------+
|    Hidden    |------------------------------>|   Visible   |
+--------------+        Keyboard Focus (0ms)   +-------------+
                                                     |
                                                     | Blur / Mouse Leave (150ms Delay) / Escape
                                                     v
```

### Key Interactions:
1.  **Hover Trigger**: Mouse enters the trigger. Wait for `300ms` delay. If mouse leaves before `300ms`, cancel opening.
2.  **Focus Trigger**: Keyboard focus lands on the trigger. Open instantly (`0ms` delay).
3.  **Dismiss Trigger**: ESC key press dismisses the tooltip. Mouse leave initiates a `150ms` closing grace-period.

---

## 2. Timing Rules (ms)

| Parameter | Standard Value | Description |
| :--- | :--- | :--- |
| `delayDuration` | `300ms` | Default hover delay before tooltip becomes visible. |
| `skipDelayDuration` | `100ms` | Grace period to bypass delay if another tooltip was recently hovered. |
| `closeDelay` | `150ms` | Delay before closing on pointer exit to allow transition over content borders. |

---

## 3. Hook Design (`useTooltip`)

The `useTooltip` hook manages open/close state transitions, timers, and returns trigger/content aria attributes.

```typescript
export interface UseTooltipProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayDuration?: number;
  disableHoverableContent?: boolean;
}

export interface UseTooltipResult {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  triggerProps: {
    "aria-describedby": string | undefined;
    "data-state": "closed" | "open";
    onPointerEnter: () => void;
    onPointerLeave: () => void;
    onFocus: () => void;
    onBlur: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
  };
  contentProps: {
    id: string;
    role: "tooltip";
    "data-state": "closed" | "open";
  };
}
```

---

## 4. Integration with Radix UI

Radix's `@radix-ui/react-tooltip` manages positioning, portal rendering, viewport boundaries, collision detection, and multi-tooltip skip-delays. 

For the UI components, we wrap Radix elements:
*   `TooltipPrimitive.Provider`: Global provider wrapping the application (manages grouped delay state).
*   `TooltipPrimitive.Root`: Manages the state machine.
*   `TooltipPrimitive.Trigger`: Subscribes trigger event handlers.
*   `TooltipPrimitive.Content`: Animated overlay body.

---

## 5. Hook Implementation: `packages/primitives/src/use-tooltip.ts`

```typescript
import * as React from "react";

export interface UseTooltipProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayDuration?: number;
}

export function useTooltip({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  delayDuration = 300,
}: UseTooltipProps = {}) {
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : localOpen;

  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentId = React.useId();

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (controlledOpen === undefined) {
        setLocalOpen(nextOpen);
      }
      if (onOpenChange) {
        onOpenChange(nextOpen);
      }
    },
    [controlledOpen, onOpenChange]
  );

  const openWithDelay = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setOpen(true);
    }, delayDuration);
  }, [delayDuration, setOpen]);

  const closeWithDelay = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  }, [setOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setOpen(false);
    }
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return {
    isOpen,
    setOpen,
    triggerProps: {
      "aria-describedby": isOpen ? contentId : undefined,
      "data-state": isOpen ? ("open" as const) : ("closed" as const),
      onPointerEnter: openWithDelay,
      onPointerLeave: closeWithDelay,
      onFocus: () => setOpen(true),
      onBlur: () => setOpen(false),
      onKeyDown: handleKeyDown,
    },
    contentProps: {
      id: contentId,
      role: "tooltip" as const,
      "data-state": isOpen ? ("open" as const) : ("closed" as const),
    },
  };
}
```
