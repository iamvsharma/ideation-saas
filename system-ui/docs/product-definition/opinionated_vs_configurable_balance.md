# Opinionated vs. Configurable Balance

This document defines the balance between strict design systems and developer flexibility, outlining what is locked down, what is open, and how consistency is maintained.

---

## ⚖️ Balance Matrix

| Feature Area | Level | Description |
| :--- | :--- | :--- |
| **Accessibility (ARIA/UX)** | 🔒 **Locked** | Screen reader, keyboard interaction patterns, and focus traps. |
| **Token Naming Conventions** | 🔒 **Locked** | Standard CSS variable names (e.g., `--color-brand-primary`). |
| **Visual Styling (Values)** | ⚙️ **Configurable** | Colors, spacing scales, fonts, and border radii. |
| **DOM Structure (TSX)** | ⚙️ **Configurable** | Local component trees, custom icons, and node ordering. |

---

## 1. Level of Opinionation: Medium (Strict Foundations + Flexible Composition)

We adopt a **Medium opinionation level**. 

The system enforces strict design tokens, naming structures, accessibility specs, and semantic workflows out of the box (ensuring premium visual consistency by default). However, it delegates full ownership of component layouts (TSX) and layout overrides (Tailwind v4 inline utility classes) to the developer's local workspace.

This prevents the "design chaos" of unconstrained layouts, while avoiding the "upgrade lock-in" of rigid, black-box UI components.

---

## 2. What is Fixed (Enforced Consistency)

To maintain clean architecture and prevent breaking the underlying system, the following areas are locked:

*   **Behavioral Logic**: All accessibility handlers, focus trapping, keyboard triggers, and state machines are locked inside `@system/primitives` (npm package). Developers consume these via custom hooks and cannot accidentally break screen reader sequences.
*   **Semantic Token Names**: The design tokens use a standardized naming convention (e.g., `--color-brand-primary`, `--spacing-brand-gutter`, `--radius-brand-md`). While developers can change their *values*, they cannot rename the variables themselves without breaking components.
*   **Base Spacing Steps**: System layout styles default to Tailwind's default 4px/0.25rem spacing grid to maintain proportional vertical rhythm.

---

## 3. What is Configurable (Creative Flexibility)

To ensure developers are never blocked, the following areas are completely configurable:

*   **Token Values**: The values of the design tokens (e.g., changing `--color-brand-primary` from Tailwind's blue-600 to a custom HSL purple) are configured in the host application's `@theme` directive in `global.css`.
*   **Component Structure (TSX)**: Since components are injected directly via the CLI, developers own the source code. They can insert icons, change HTML tags (e.g., from `button` to `a`), or wrap elements in extra helper containers.
*   **Inline Utility Override**: If a specific button needs custom sizing, spacing, or hover animations, developers can simply edit its Tailwind classes in the TSX file directly.

---

## 4. Guardrails to Prevent Misuse

We implement the following guardrails to keep codebases clean and consistent:

*   **Semantic Color linting**: The CLI warns if it detects arbitrary hex codes (e.g., `text-[#ff0055]`) instead of standard token classes (e.g., `text-brand-primary`) in component templates.
*   **A11y Hook Enforcement**: Core interactive tags returned from `@system/primitives` hooks must be spread onto the HTML elements:
    ```tsx
    // The CLI injects this; deleting `...getInputProps()` will trigger lint warnings
    <input {...getInputProps()} />
    ```
*   **CSS-first Theme Schema**: Standardized schema checking during `npx @system-ui/cli init` validates that all required theme variables are present in the CSS setup.

---

## 5. Example: Customizing a Component

Suppose a developer wants to customize a default **Primary Button** injected by the system.

### A. Default Injected Component (`button.tsx`)
```tsx
import * as React from "react";
import { useButton } from "@system/primitives";

export function Button({ children, ...props }) {
  const { buttonProps } = useButton(props);

  return (
    <button 
      className="px-4 py-2 text-sm font-semibold rounded-brand-md bg-brand-primary text-white hover:bg-brand-hover transition-colors"
      {...buttonProps}
    >
      {children}
    </button>
  );
}
```

### B. Scenario 1: Changing Styling Globally (The Configurable Way)
If the developer wants to change the border-radius and brand primary color for *every* button and component in the app, they simply edit their `global.css`:
```css
@theme {
  --color-brand-primary: hsl(262, 80%, 50%);
  --color-brand-hover: hsl(262, 80%, 40%);
  --radius-brand-md: 9999px; /* Changes all rounded-brand-md components to pill shape */
}
```

### C. Scenario 2: Changing a Single Component (The Customization Way)
If the developer needs a specific button to have custom icons, custom padding, and a border style without affecting other buttons, they modify the local `button.tsx` code:
```tsx
import * as React from "react";
import { useButton } from "@system/primitives";
import { ShieldCheckIcon } from "@heroicons/react/24/solid"; // Custom asset

export function Button({ children, ...props }) {
  const { buttonProps } = useButton(props);

  return (
    <button 
      className="inline-flex items-center gap-2 px-6 py-3 text-base font-bold rounded-lg border-2 border-brand-primary bg-transparent text-brand-primary hover:bg-brand-primary hover:text-white transition-all"
      {...buttonProps}
    >
      <ShieldCheckIcon className="w-5 h-5" />
      {children}
    </button>
  );
}
```
*Note: The accessibility states (`buttonProps`) remain completely intact while the layout, styling, and icons are altered.*
