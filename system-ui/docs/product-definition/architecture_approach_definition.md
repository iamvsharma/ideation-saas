# Architectural Approach: Hybrid Model

This document defines the architectural style of the pluggable UI system, selecting a **Hybrid Architecture** (combining Headless Core Logic with Ejectable/Styled Component Templates).

---

## 1. Chosen Architecture: The Hybrid Model

We choose a **Hybrid Model** that merges the behavior control of headless libraries with the rapid drop-in utility of pre-styled components:

```mermaid
graph TD
    Host["Host Application Codebase"]
    
    subgraph UI ["Pluggable UI Architecture"]
        Tokens["@system/tokens (npm) <br> CSS Variables Theme Schema"]
        Primitives["@system/primitives (npm) <br> Hook-based Headless Logic"]
        Templates["@system/cli templates (npx eject) <br> Visual TSX Components"]
    end
    
    Tokens -->|Imports to global.css| Host
    Primitives -->|Imports behavior hooks| Host
    Templates -->|Scaffolds code directly into| Host
```

### Strategic Alignment
- **Headless Core**: All complex UX controls—keyboard traps, focus loop states, ARIA accessibility markup, and event management—are encapsulated in immutable hooks distributed as `@system/primitives`.
- **Ejectable Styling Layer**: The visual layers (markup structures and Tailwind CSS v4 class names) are scaffolded as editable `.tsx` component templates that developers copy into their projects using the CLI.

---

## 2. Layer Breakdown

The system is separated into three highly defined architectural layers:

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Pattern / Layout Layer (TSX + Tailwind Utilities)         │
│    Ejected via CLI -> E.g., src/components/ui/button.tsx     │
├─────────────────────────────────────────────────────────────┤
│ 2. Behavioral Logic Layer (Hooks & State Machines)          │
│    Imported via npm dependency -> @system/primitives         │
├─────────────────────────────────────────────────────────────┘
│ 3. Style Foundations & Theme Tokens (CSS Variables Schema)  │
│    Imported via npm dependency -> @system/tokens            │
└─────────────────────────────────────────────────────────────┘
```

### A. Style Foundations Layer (`@system/tokens`)
- **Distribution**: Versioned npm package.
- **Responsibility**: Houses brand styles (colors, layout gutters, border-radii, motion easing).
- **Format**: Tailwind v4 compatible CSS files containing tokenized CSS variables.
- **Integration**: Injected into the top of the host application's root stylesheet via standard CSS imports.

### B. Behavioral Logic Layer (`@system/primitives`)
- **Distribution**: Versioned npm package.
- **Responsibility**: Manages behavioral primitives (focus rings, tab selection indexing, modal overlay open/close state machines, click-outside closures, accessibility bindings).
- **Format**: Zero-dependency React custom hooks (`useButton`, `useTabs`, `useDropdown`, etc.) and lightweight utility wrappers (`Slot`).

### C. Pattern & Component Layout Layer (CLI Templates)
- **Distribution**: Compiled template registry scaffolded via `npx @system/cli add`.
- **Responsibility**: Defines the HTML structure (semantic layout) and visual styling (Tailwind CSS class names) for individual components.
- **Format**: Raw TSX components, which consume the behavior hooks and tokens, written directly into the developer's target folders.

---

## 3. npm and npx Distribution Strategy

By separating behavior from style, we optimize for both updates and custom modifications:

- **Why npm for Logic & Tokens**: Updates to security, accessibility compliance (WCAG 2.2), browser-compatibility bug fixes, or brand token palettes can be shipped directly through simple NPM package upgrades without overriding the user's custom visual modifications.
- **Why npx for Component Layouts**: Component layouts are highly application-specific. By copying the TSX files directly into the host project (`npx @system/cli add <component>`), developers avoid "upgrade dead-ends" (where changing the design library breaks user customizations). The developer retains 100% control of the component's HTML structure and Tailwind layout classes.

---

## 4. Pros & Cons Analysis

### Pros
- **Infinite Tailoring**: Since the TSX layout code is local, developers can add custom JSX, hooks, or styles inside the component file without complex CSS overrides or selector battles.
- **Uncompromised Accessibility**: Complex keyboard interactions and ARIA accessibility roles are enforced by `@system/primitives` hooks, preventing developers from breaking accessibility during visual restructuring.
- **Micro-Sized Bundles**: Only the behavioral primitives actually used are imported. Tailwind classes compile down to minimal utility CSS, resulting in extremely high performance.
- **Clean Upgrade Paths**: Upgrading logic features or global tokens simply requires upgrading the `@system/primitives` or `@system/tokens` npm packages.

### Cons
- **Local Code Management**: Changes made to scaffolded files are not automatically tracked by the package provider. The user must manually reconcile visual updates if the default template changes.
- **Tailwind CSS v4 Dependency**: The component layout files depend strictly on a working Tailwind CSS v4 environment.

---

## 5. Enterprise-Level Customization Example

An enterprise needs to customize the scaffolded `Button` component to integrate with a custom telemetry system and support a non-standard brand layout.

### Step 1: Scaffold Component
```bash
npx @system/cli add button
```

### Step 2: Customize Component
The developer opens `src/components/ui/button.tsx` and customizes it directly:
- Appends telemetry/analytics reporting inside the local event handler.
- Adds custom animations or enterprise branding structures.

```tsx
import * as React from "react";
import { Slot, useButton, UseButtonProps } from "@system/primitives";

export interface ButtonProps extends UseButtonProps, Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  variant?: "primary" | "secondary";
  analyticsLabel?: string; // Enterprise Custom Prop
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = "primary", analyticsLabel, onClick, ...props }, ref) => {
    // 1. Core behavior remains standard and accessible
    const { buttonProps } = useButton({ ...props, onClick });

    // 2. Custom event handler injection for enterprise analytics
    const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (analyticsLabel) {
        window.sendTelemetry?.("button_click", { label: analyticsLabel });
      }
      buttonProps.onClick?.(e);
    };

    return (
      <button
        ref={ref}
        {...buttonProps}
        onClick={handleButtonClick}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          variant === "primary" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-200 text-black"
        }`}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
```
Because the component file lives inside the developer's codebase, this level of custom logic injection is trivial. In a standard npm-based UI library, this would require complex overrides, props forwarding, or wrapping elements, adding unnecessary layers of abstraction.
