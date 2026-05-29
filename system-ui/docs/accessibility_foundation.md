# Accessibility Foundation (WCAG & ARIA Standards)

This document designs the accessibility (a11y) foundation for the `@system` design system, detailing ARIA roles, state-to-attribute mappings, integration guidelines for Radix primitives, and practical execution code.

---

## 1. ARIA Role Mapping Table

The following table summarizes the semantic ARIA mappings for our core components. Radix UI handles the low-level attribute bindings natively; our wrappers must ensure correct custom label merging and interactive states.

| Component | ARIA Role | Required ARIA Attributes | Managed State Attributes | Keyboard Interactions |
| :--- | :--- | :--- | :--- | :--- |
| **Button** | `button` | `aria-haspopup` (if triggers menu/popover) | `aria-disabled` (for logical disabled state) | `Enter`, `Space` |
| **Dialog** | `dialog` or `alertdialog` | `aria-modal="true"`, `aria-labelledby`, `aria-describedby` | `aria-hidden` on app root when open | `Esc` to close, `Tab` focus trap |
| **Dropdown Menu** | `menu` | `aria-orientation`, `aria-labelledby` | `aria-expanded` (on trigger), `aria-checked` (items) | `ArrowUp`/`ArrowDown` to navigate, `Enter` to select |
| **Popover** | `dialog` | `aria-haspopup="dialog"`, `aria-controls` | `aria-expanded` (on trigger) | `Esc` to close, `Tab` boundary loop |
| **Tabs** | `tablist`, `tab`, `tabpanel` | `aria-multiselectable="false"` (list), `aria-controls` (tab) | `aria-selected="true/false"` (tab) | `ArrowLeft`/`ArrowRight` to switch tabs |
| **Switch** | `switch` | None | `aria-checked="true/false"`, `aria-required` | `Space` / `Enter` to toggle |

---

## 2. Rules for Applying Attributes

To guarantee high screen-reader compliance without bloating DOM structures, apply these rules:

1.  **Polymorphic Triggers (`asChild`)**:
    Always ensure trigger components pass focus and click listeners to their children. Use the Radix `Slot` primitive so that underlying nodes receive ARIA bindings correctly:
    ```tsx
    // Correct composition
    <DialogTrigger asChild>
      <button>Open</button>
    </DialogTrigger>
    ```
2.  **Explicit Labels for Icons**:
    If a component contains only an icon (e.g., a circular close button), you **must** supply an `aria-label` or wrap the icon inside a helper with a `.sr-only` (screen-reader-only) utility.
3.  **Logical vs. Hard Disabling**:
    When a component is disabled:
    *   Avoid using `disabled` attribute if you want the element to remain focusable in the tab sequence (e.g., to allow users with screen readers to read a disabled button tooltip). Use `aria-disabled="true"` instead.
    *   Use `disabled` only when the element must be completely skipped by all assistive technologies.

---

## 3. Common Accessibility Pitfalls

*   **Pitfall 1: Focus Loss on Dialog Closure**:
    When closing a modal, focus must return to the element that triggered it. Radix handles this, but custom triggers rendered via portal hooks often break this chain. Always verify focus goes back to the trigger.
*   **Pitfall 2: Duplicate Title Elements**:
    Including a native title tooltip (`title="..."`) alongside an `aria-label` causes screen readers to read the name twice. Avoid `title` for buttons.
*   **Pitfall 3: Keyboard-Inaccessible Hover Actions**:
    Displaying tooltips or dropdowns solely on mouse hover makes them invisible to keyboard-only and screen-reader users. Ensure all hover states trigger on focus (e.g., using Tailwind's `focus-within` or Radix `Tooltip` triggers).

---

## 4. Integration Strategy with Radix Primitives

Radix UI handles low-level event listeners, focus-trapping, and ARIA bindings. Our integration strategy layers **styling hooks**, **theme injection**, and **prop-merging rules** on top:

*   **Focus Rings**: Enforce high-contrast focus rings using Tailwind v4. Avoid styling default focus. Use `focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2`.
*   **State Styling**: Style component visual updates using Radix's state attributes:
    *   Active/Open: `data-[state=open]:...`
    *   Active Selection: `data-[state=active]:...`
    *   Checked Switch: `data-[state=checked]:...`
*   **DOM Merging**: Always forward `ref` and merge incoming HTML props using a standard utility to prevent breaking Radix's internal ref bindings.

---

## 5. Example Implementation Snippet (Type-Safe Switch)

The following example shows how to wrap a Radix Switch primitive, preserving full accessibility and custom layout extensions:

```tsx
import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label?: string;
  description?: string;
}

export const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ className = "", label, description, id, ...props }, ref) => {
  const switchId = id || React.useId();
  const descId = React.useId();

  return (
    <div className="flex items-start space-x-3">
      <SwitchPrimitive.Root
        ref={ref}
        id={switchId}
        aria-describedby={description ? descId : undefined}
        className={`peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-blue-600 data-[state=unchecked]:bg-gray-200 ${className}`}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform duration-200 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0`}
        />
      </SwitchPrimitive.Root>
      
      {(label || description) && (
        <div className="grid gap-1.5 leading-none">
          {label && (
            <label
              htmlFor={switchId}
              className="text-sm font-medium text-gray-900 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {label}
            </label>
          )}
          {description && (
            <span id={descId} className="text-xs text-gray-500">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

Switch.displayName = SwitchPrimitive.Root.displayName;
```
