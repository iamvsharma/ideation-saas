# Headless Dropdown Specification

This specification designs a headless Dropdown primitive designed to handle dynamic content, robust positioning, keyboard navigation (arrow keys, escape, enter), typeahead support, and native integration with Radix Dropdown Menu.

---

## 1. State Model

A dropdown is represented by a simple open/close state machine, coupled with keyboard/focus tracking and typeahead buffer state.

```
       +-----------------------------------------------+
       |                                               |
       v                                               | Click Trigger /
+--------------+    Click Trigger / Enter     +--------+-----+
|    Closed    |----------------------------->|     Open     |
+--------------+                              +--------------+
                                                     |
                                                     | Escape / Click Outside / Choose
                                                     v
```

### State Variables:
*   `isOpen`: Boolean flag indicating if the dropdown popover is visible.
*   `typeaheadQuery`: Accumulated string buffer of characters typed by the user to select items.
*   `focusedIndex`: Index of the currently highlighted option (optional when delegated to Radix).
*   `triggerRef` / `contentRef`: References to the trigger button and menu container.

---

## 2. Interaction Flow

1.  **Trigger Interactions**:
    *   `Click`: Toggle dropdown open/closed.
    *   `ArrowDown` / `ArrowUp` / `Space` / `Enter` (when focused): Open the dropdown and focus the first/last item.
2.  **Item Interactions**:
    *   `ArrowDown`: Move focus to the next item (looping around).
    *   `ArrowUp`: Move focus to the previous item (looping around).
    *   `Enter` / `Space`: Select the active item and close the dropdown.
    *   `Escape`: Close the dropdown and restore focus back to the trigger button.
    *   `Character input (a-z)`: Append to typeahead buffer, scan items, and focus the first item matching the search prefix.

---

## 3. Hook Design (`useDropdown`)

The `useDropdown` hook encapsulates open/close state, refs, and the typeahead registry/scanning.

```typescript
export interface UseDropdownProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: string[]; // Used for typeahead match scan
}

export interface UseDropdownResult {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  triggerProps: {
    ref: React.RefObject<any>;
    onClick: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
    "aria-haspopup": "menu";
    "aria-expanded": boolean;
  };
  contentProps: {
    ref: React.RefObject<any>;
    onKeyDown: (e: React.KeyboardEvent) => void;
  };
  typeaheadSearch: (char: string) => number; // Returns matching index
}
```

---

## 4. Integration with Radix UI

Radix's `@radix-ui/react-dropdown-menu` handles complex positioning (using Floating UI/Popper under the hood), scroll trapping, and focus trapping. Our headless primitive exposes a lightweight wrapper that extends Radix's state and keyboard hooks.

For custom styled packages, we wrap Radix elements:
*   `DropdownMenuPrimitive.Root`: Bound to `open`/`onOpenChange`.
*   `DropdownMenuPrimitive.Trigger`: Binds trigger refs and roles.
*   `DropdownMenuPrimitive.Content`: Positioned popover body.
*   `DropdownMenuPrimitive.Item`: Individual menu items.

---

## 5. Hook Implementation: `packages/primitives/src/use-dropdown.ts`

Here is the robust hook logic supporting typeahead matching.

```typescript
import * as React from "react";

export interface UseDropdownProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: string[];
}

export function useDropdown({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  items = [],
}: UseDropdownProps = {}) {
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : localOpen;

  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const typeaheadBufferRef = React.useRef("");
  const typeaheadTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const handleTypeahead = React.useCallback(
    (char: string): number => {
      if (typeaheadTimeoutRef.current) {
        clearTimeout(typeaheadTimeoutRef.current);
      }

      typeaheadBufferRef.current += char.toLowerCase();
      
      // Clear buffer after 1 second of inactivity
      typeaheadTimeoutRef.current = setTimeout(() => {
        typeaheadBufferRef.current = "";
      }, 1000);

      const query = typeaheadBufferRef.current;
      const matchIndex = items.findIndex((item) =>
        item.toLowerCase().startsWith(query)
      );

      return matchIndex;
    },
    [items]
  );

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }

    // Typeahead handling on item character typing
    if (e.key.length === 1 && /[a-z0-9]/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const matchIdx = handleTypeahead(e.key);
      if (matchIdx !== -1 && contentRef.current) {
        // Query items and focus matched index
        const itemNodes = contentRef.current.querySelectorAll('[role="menuitem"]');
        const targetNode = itemNodes[matchIdx] as HTMLElement | undefined;
        targetNode?.focus();
      }
    }
  };

  React.useEffect(() => {
    return () => {
      if (typeaheadTimeoutRef.current) {
        clearTimeout(typeaheadTimeoutRef.current);
      }
    };
  }, []);

  return {
    isOpen,
    setOpen,
    triggerProps: {
      ref: triggerRef,
      onClick: () => setOpen(!isOpen),
      onKeyDown: handleTriggerKeyDown,
      "aria-haspopup": "menu" as const,
      "aria-expanded": isOpen,
    },
    contentProps: {
      ref: contentRef,
      onKeyDown: handleContentKeyDown,
    },
    typeaheadSearch: handleTypeahead,
  };
}
```
