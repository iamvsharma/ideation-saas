# Semantic Design Tokens Reference Guide

This document defines the **Semantic Tokens** (Tier 2: System Alias) and **Component Tokens** (Tier 3: Scoped Overrides) of the pluggable SaaS UI System. It details the mapping structure from base tokens, token naming conventions, example mappings, and standard component usage patterns.

---

## 1. Mapping Structure (Base → Semantic → Component)

To support theming, branding, and dark mode without altering component implementations, design tokens are split into three distinct, hierarchical tiers:

```mermaid
graph LR
    Base["Tier 1: Base/Reference Tokens <br> (Raw values e.g. baseTokens.color.blue[600])"]
    Semantic["Tier 2: Semantic Tokens <br> (Abstract intent e.g. color.primary, color.background)"]
    Component["Tier 3: Component Tokens <br> (Scoped overrides e.g. radius.button, radius.card)"]

    Base --> Semantic
    Semantic --> Component
```

### Architectural Principles:
*   **Encapsulation**: Base tokens (`baseTokens`) hold the raw constants (HEX, rem, etc.). Components **never** use base tokens directly.
*   **Abstraction**: Semantic tokens group raw base tokens into functional meanings (e.g., a warning state or a text hierarchy level).
*   **Theming**: Branding is achieved by swapping the base tokens that semantic tokens reference, or by overriding the semantic definitions per tenant/scheme (e.g., swapping primary blue to primary emerald for a different brand, or flipping background values in dark mode).

---

## 2. Token Naming Conventions

All design tokens follow a strict, lowercase kebab-case naming scheme. This structure ensures perfect readability, standard Tailwind config propagation, and IDE auto-completion.

$$\text{--sys-}[\text{tier}]-[\text{category}]-[\text{semantic-intent}]-[\text{variant}]-[\text{state}]$$

| Prefix | Tier | Purpose | CSS Prefix | Example |
| :--- | :--- | :--- | :--- | :--- |
| `sys-ref` | Tier 1 (Reference) | Raw values and scales. | `--sys-ref-` | `--sys-ref-color-blue-600` |
| `sys-sem` | Tier 2 (Semantic) | System-wide alias intent. | `--sys-sem-` | `--sys-sem-color-brand-primary` |
| `sys-cmp` | Tier 3 (Component) | Scoped component override. | `--sys-cmp-` | `--sys-cmp-button-primary-bg` |

---

## 3. Example Mappings

Below are the mappings for the core tokens requested, demonstrating how raw base tokens resolve to semantic meanings.

### 3.1. Colors

Semantic colors abstract color intents, enabling dark mode overrides by swapping the reference scales under media queries.

| Semantic Token | Description | Light Mode Base Value | Dark Mode Base Value | HSL Coordinate Mappings |
| :--- | :--- | :--- | :--- | :--- |
| **`color.primary`** <br> `--sys-sem-color-brand-primary` | Primary branding color. | `#635bff` (Blue 500) | `#635bff` (Blue 500) | `hsl(var(--sys-ref-color-blue-500))` |
| **`color.background`** <br> `--sys-sem-color-bg-primary` | Base background color. | `#ffffff` (Pure White) | `#0c0e12` (Slate 950) | Light: `hsl(0 0% 100%)` <br> Dark: `hsl(var(--sys-ref-color-slate-950))` |
| **`color.text.primary`** <br> `--sys-sem-color-text-primary` | Main text color. | `#161a20` (Slate 900) | `#f8f9fa` (Slate 50) | Light: `hsl(var(--sys-ref-color-slate-900))` <br> Dark: `hsl(var(--sys-ref-color-slate-50))` |

### 3.2. Radius

Radius tokens control control-roundness defaults across UI components. Swapping these allows a tenant to switch between boxy, standard, or highly rounded aesthetics.

| Component / Semantic Token | Description | Base Token Source | Base Value | CSS Variable Reference |
| :--- | :--- | :--- | :--- | :--- |
| **`radius.button`** <br> `--sys-cmp-button-radius` | Corner radius for controls. | `baseTokens.radius.md` | `0.375rem` (6px) | `var(--sys-sem-radius-control)` |
| **`radius.card`** <br> `--sys-cmp-card-radius` | Corner radius for surfaces/containers. | `baseTokens.radius.lg` | `0.5rem` (8px) | `var(--sys-sem-radius-surface)` |
| `--sys-sem-radius-control` | Standard radius alias. | `baseTokens.radius.md` | `0.375rem` (6px) | `var(--sys-ref-radius-md)` |
| `--sys-sem-radius-surface` | Surface radius alias. | `baseTokens.radius.xl` | `0.75rem` (12px) | `var(--sys-ref-radius-xl)` |

### 3.3. Spacing Defaults

Spacing tokens dictate vertical/horizontal grids, gutters, and layout densities.

| Semantic Token | Intent | Base Token Source | Base Value | CSS Variable |
| :--- | :--- | :--- | :--- | :--- |
| **`spacing.gutter`** <br> `--sys-sem-space-gutter` | Core page layout outer margin. | `baseTokens.spacing[4]` | `1rem` (16px) | `var(--sys-ref-space-4)` |
| **`spacing.panel`** <br> `--sys-sem-space-panel` | Padding inside dialog panels & cards. | `baseTokens.spacing[6]` | `1.5rem` (24px) | `var(--sys-ref-space-6)` |
| **`spacing.item-gap`** <br> `--sys-sem-space-item-gap` | Small gap between elements (e.g. lists). | `baseTokens.spacing[2]` | `0.5rem` (8px) | `var(--sys-ref-space-2)` |

---

## 4. Usage Examples in Components

Components must **only** reference semantic (`Tier 2`) or component (`Tier 3`) variables. In addition, components must provide default fallbacks to ensure structural visual stability if variables are not defined.

### 4.1. React Component Usage (CSS Variables)

Here is a standard React component implementing a premium **Button** and **Card**, strictly consuming variables:

```tsx
import React from "react";

// Card Component using Semantic and Scoped Component Radius variables
interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = "" }) => {
  return (
    <div
      className={`border p-[var(--sys-sem-space-panel,24px)] ${className}`}
      style={{
        backgroundColor: "var(--sys-sem-color-bg-primary, #fff)",
        borderColor: "var(--sys-sem-color-border-primary, #e2e6ea)",
        borderRadius: "var(--sys-cmp-card-radius, var(--sys-sem-radius-surface, 8px))",
        boxShadow: "var(--sys-sem-shadow-card)",
      }}
    >
      {children}
    </div>
  );
};

// Button Component implementing Primary states
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <button
      {...props}
      className="inline-flex items-center justify-center font-semibold transition-all duration-fast ease-interaction"
      style={{
        backgroundColor: "var(--sys-cmp-button-primary-bg, var(--sys-sem-color-brand-primary))",
        color: "var(--sys-cmp-button-primary-text, var(--sys-sem-color-text-on-solid))",
        borderRadius: "var(--sys-cmp-button-radius, var(--sys-sem-radius-control, 4px))",
        padding: "var(--sys-ref-space-2) var(--sys-ref-space-4)",
      }}
    />
  );
};
```

### 4.2. Tailwind CSS Propagation

With Tailwind CSS v4's CSS-first theme mappings, developers can write standard utility classes that propagate semantic values automatically:

```tsx
export const Banner: React.FC = () => {
  return (
    // Uses CSS-first theme-mapped variable bindings: bg-bg-primary (bg-primary), text-text-primary, border-border-primary
    <div className="bg-bg-secondary border border-border-primary rounded-lg p-panel flex gap-item">
      <div className="flex-1">
        <h3 className="text-text-primary font-bold text-lg">System Update</h3>
        <p className="text-text-muted text-sm mt-1">
          A new premium color palette has been applied.
        </p>
      </div>
      <button className="bg-brand-primary hover:bg-brand-primary-hover text-text-on-solid rounded-control px-4 py-2 text-sm font-semibold transition-interaction">
        Dismiss
      </button>
    </div>
  );
};
```
