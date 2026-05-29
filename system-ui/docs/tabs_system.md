# Headless Tabs Specification

This specification designs a headless Tabs primitive designed to handle dynamic tab panels, robust keyboard activation (horizontal/vertical layout structures), and native integration with Radix Tabs.

---

## 1. State Model

A tab group is represented by a single active tab value, coupled with optional orientation and activation behavior (automatic vs manual).

```
   [Tab A (Active)] -------- Click / ArrowRight / Focus --------> [Tab B (Active)]
          |                                                              |
          v                                                              v
+-------------------+                                          +-------------------+
| Panel A (Visible) |                                          | Panel B (Visible) |
+-------------------+                                          +-------------------+
```

### State Variables:
*   `selectedValue`: String identifier of the currently active tab.
*   `orientation`: `"horizontal"` | `"vertical"` layout mapping.
*   `activationMode`: `"automatic"` (activates on arrow focus) | `"manual"` (activates on Space/Enter).

---

## 2. Interaction Rules (WCAG 2.1 Compliance)

1.  **Tab List Keyboard Controls**:
    *   `ArrowRight` / `ArrowLeft` (Horizontal): Move focus to next/previous tab.
    *   `ArrowDown` / `ArrowUp` (Vertical): Move focus to next/previous tab.
    *   `Home` / `End`: Focus first/last tab.
    *   `Space` / `Enter` (when manual activation is enabled): Activate the focused tab.
2.  **ARIA Attributes Mapping**:
    *   Tab Container: `role="tablist"`, `aria-orientation="..."`
    *   Tab Trigger: `role="tab"`, `aria-selected="true|false"`, `aria-controls="panel-id"`, `id="trigger-id"`
    *   Tab Panel: `role="tabpanel"`, `aria-labelledby="trigger-id"`, `id="panel-id"`

---

## 3. Hook Design (`useTabs`)

The `useTabs` hook manages selecting tabs, tracking active indicators, and handling keydown focus shifts.

```typescript
export interface UseTabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  activationMode?: "automatic" | "manual";
}

export interface UseTabsResult {
  selectedValue: string;
  setSelectedValue: (value: string) => void;
  tabListProps: {
    role: "tablist";
    "aria-orientation": "horizontal" | "vertical";
  };
  getTriggerProps: (value: string) => {
    id: string;
    role: "tab";
    "aria-selected": boolean;
    "aria-controls": string;
    onClick: () => void;
  };
  getPanelProps: (value: string) => {
    id: string;
    role: "tabpanel";
    "aria-labelledby": string;
    hidden: boolean;
  };
}
```

---

## 4. Integration with Radix UI

Radix's `@radix-ui/react-tabs` handles the full range of keyboard controls, focus tracking, and dynamic tab swapping out of the box. 

For the UI components, we wrap Radix elements:
*   `TabsPrimitive.Root`: Bound to `value`/`onValueChange`.
*   `TabsPrimitive.List`: Flex/grid container layout for trigger targets.
*   `TabsPrimitive.Trigger`: Individual tab selection buttons.
*   `TabsPrimitive.Content`: Active panel body display.

---

## 5. Hook Implementation: `packages/primitives/src/use-tabs.ts`

```typescript
import * as React from "react";

export interface UseTabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  activationMode?: "automatic" | "manual";
}

export function useTabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  orientation = "horizontal",
  activationMode = "automatic",
}: UseTabsProps = {}) {
  const [localValue, setLocalValue] = React.useState(defaultValue || "");
  const selectedValue = controlledValue !== undefined ? controlledValue : localValue;

  const setSelectedValue = React.useCallback(
    (nextValue: string) => {
      if (controlledValue === undefined) {
        setLocalValue(nextValue);
      }
      if (onValueChange) {
        onValueChange(nextValue);
      }
    },
    [controlledValue, onValueChange]
  );

  const baseId = React.useId();

  return {
    selectedValue,
    setSelectedValue,
    tabListProps: {
      role: "tablist" as const,
      "aria-orientation": orientation,
    },
    getTriggerProps: (val: string) => ({
      id: `${baseId}-trigger-${val}`,
      role: "tab" as const,
      "aria-selected": selectedValue === val,
      "aria-controls": `${baseId}-panel-${val}`,
      onClick: () => {
        if (activationMode === "automatic") {
          setSelectedValue(val);
        }
      },
      onKeyDown: (e: React.KeyboardEvent) => {
        if (activationMode === "manual" && (e.key === " " || e.key === "Enter")) {
          e.preventDefault();
          setSelectedValue(val);
        }
      },
    }),
    getPanelProps: (val: string) => ({
      id: `${baseId}-panel-${val}`,
      role: "tabpanel" as const,
      "aria-labelledby": `${baseId}-trigger-${val}`,
      hidden: selectedValue !== val,
    }),
  };
}

export type UseTabsResult = ReturnType<typeof useTabs>;
```
