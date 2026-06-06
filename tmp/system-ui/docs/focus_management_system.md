# Focus Management System Design

This document details the focus management model for the `@system` design system, ensuring full accessibility (a11y) compliance, predictable keyboard cycling, and robust support for modular, plugin-injected components.

---

## 1. Focus Management Principles

To provide an optimal keyboard-first user experience:
1.  **No Focus Blackholes**: Focus must always reside on an explicit, visible interactive element. If an element disappears (e.g., from a deletion), focus must immediately transfer to a logical sibling or parent container.
2.  **Explicit Focus Restorations**: When dismissing temporary overlays (menus, dialogs), focus **must** return to the originating trigger button.
3.  **Visible Indicator Enforcements**: The system styles focus with high contrast (`outline-none ring-2 ring-blue-600 ring-offset-2`). Focus rings must only display on keyboard actions (using CSS `:focus-visible` or Tailwind `focus-visible:` utilities).

---

## 2. Focus Lifecycle

```mermaid
graph TD
    Trigger[User activates Trigger] -->|Store document.activeElement| Open[Container Opens]
    Open -->|Focus first interactive child| Active[Active Interaction]
    Active -->|Tab cycling trapped inside container| Active
    Active -->|User presses Escape / Closes| Close[Container Closes]
    Close -->|Restore focus to stored element| Trigger
```

*   **Phase 1: Open (Capture)**: Prior to rendering or rendering inside a portal, capture `document.activeElement` as the origin reference. Focus the designated initial element (e.g., input inside search modal).
*   **Phase 2: Interact (Trap)**: intercept `Tab` / `Shift + Tab` keypress events. If focus attempts to leave the boundary, loop it back (Tab goes to first child; Shift + Tab goes to last child).
*   **Phase 3: Close (Restore)**: After animations transition out, check if the origin reference is still present in the DOM. If so, return focus to it. Otherwise, fallback to the parent container.

---

## 3. Handling Edge Cases

*   **Nested Modals / Overlays**:
    Focus management must act as a stack (Last-In, First-Out). The topmost open modal traps focus. As it closes, it returns focus to the second modal's active item, and so on.
*   **Asynchronous Content Rendering**:
    If a modal renders content dynamically after fetching (e.g., spinner transitioning to content), wait to apply focus trapping until the loading state resolves. Define container `aria-busy="true"` during the transition.
*   **Dynamic Unmounting (Deleted Focus Targets)**:
    If a user clicks "Delete" on an active list item, that item unmounts. The focus manager must programmatically move focus to the adjacent item (or the list container itself) before unmounting occurs.

---

## 4. Integration with Radix Primitives

Radix UI includes `FocusScope` under the hood for Dialog, Popover, and Dropdown Menu.
*   **asChild Custom Triggers**:
    Radix automatically restores focus to the trigger element when using `<DialogTrigger asChild>`. We must ensure our custom components forward references cleanly (`React.forwardRef`) so Radix can locate the DOM trigger node.
*   **Manual Focus Override**:
    Use the `onOpenAutoFocus` and `onCloseAutoFocus` event hooks exposed by Radix primitives to override defaults (e.g., preventing focus from immediately jumping to the close button when a dialog opens).

---

## 5. Hook Design: `useFocusManager`

For custom containers, overlays, or dynamically injected widgets that do not use Radix primitives directly, the following React hook implements focus trapping and restoration:

```typescript
import * as React from "react";

export interface FocusManagerOptions {
  /** If true, traps focus within the element. */
  active?: boolean;
  /** Custom element to focus upon mount. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
}

export function useFocusManager(
  containerRef: React.RefObject<HTMLElement | null>,
  options: FocusManagerOptions = {}
) {
  const { active = true, initialFocusRef } = options;
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  // Helper to extract focusable elements inside container
  const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
    return Array.from(
      container.querySelectorAll<HTMLElement>(
        'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]'
      )
    ).filter(el => el.tabIndex !== -1);
  };

  React.useEffect(() => {
    if (!active || typeof window === "undefined") return;

    // Store previous active element
    previousFocusRef.current = document.activeElement as HTMLElement;

    // Apply initial focus
    if (initialFocusRef?.current) {
      initialFocusRef.current.focus();
    } else if (containerRef.current) {
      const focusables = getFocusableElements(containerRef.current);
      if (focusables[0]) {
        focusables[0].focus();
      } else {
        containerRef.current.focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !containerRef.current) return;

      const focusables = getFocusableElements(containerRef.current);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (e.shiftKey) {
        // Shift + Tab: loop back to last element if on first
        if (activeElement === first) {
          last?.focus();
          e.preventDefault();
        }
      } else {
        // Tab: loop to first element if on last
        if (activeElement === last) {
          first?.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Restore focus
      if (previousFocusRef.current && document.body.contains(previousFocusRef.current)) {
        previousFocusRef.current.focus();
      }
    };
  }, [active, containerRef, initialFocusRef]);
}
```
