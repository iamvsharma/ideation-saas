# Monorepo Workspace Architecture Design

This document outlines the package layout, dependency constraints, import boundaries, and code compilation rules for our multi-package pluggable UI monorepo.

---

## 📐 Package Dependency Graph

```mermaid
graph TD
    CLI["@system/cli (Scaffolder Node app)"] -.->|Packages templates as static assets| Patterns
    Patterns["@system/patterns (Full UI Blocks)"] --> Components["@system/components (Styled UI)"]
    Patterns --> Primitives["@system/primitives (A11y Core)"]
    Patterns --> Tokens["@system/tokens (CSS Theme)"]
    
    Components --> Primitives
    Components --> Tokens
    
    Plugins["@system/plugins (Ecosystem integration)"] --> Primitives
    Plugins --> Tokens
```

---

## 1. Folder Structure (Tree Format)

Below is the workspace structure of our monorepo setup:

```text
system-ui/
├── apps/
│   ├── docs/                 # Documentation website (Next.js)
│   └── sandbox/              # Local development sandbox for testing components
├── packages/
│   ├── cli/                  # Node.js binary CLI tool (npx-driven)
│   │   ├── src/              # AST injection logic & templates
│   │   └── package.json
│   ├── tokens/               # Design token values & theme variables
│   │   ├── src/              # CSS scale configs & JSON definitions
│   │   └── package.json
│   ├── primitives/           # Accessibility and focus state hooks (headless)
│   │   ├── src/              # useButton, useCombobox focus hooks
│   │   └── package.json
│   ├── components/           # Styled atomic components (TSX + Tailwind v4)
│   │   ├── src/              # Button.tsx, Input.tsx
│   │   └── package.json
│   ├── patterns/             # Pluggable feature flows (TSX + inline variables)
│   │   ├── src/              # CommandPalette.tsx, StripeBilling.tsx
│   │   └── package.json
│   └── plugins/              # Extensible middleware (Stripe, Auth integrations)
│       ├── src/              # StripeProvider, AuthMiddleware
│       └── package.json
├── package.json              # Monorepo root configuration
├── pnpm-workspace.yaml       # pnpm workspace definition
└── turbo.json                # Turborepo task pipeline config
```

---

## 2. Purpose of Each Package

*   **`@system/tokens`**: The core source-of-truth for design values (colors, sizing, typography scale, border-radii). Distributed as raw CSS Custom Properties and compile-time JSON constants.
*   **`@system/primitives`**: Headless React hooks managing interaction states. Enforces WAI-ARIA guidelines, manages active focus traps, and resolves keyboard sequences with zero visual styling.
*   **`@system/components`**: Atomic visual primitives (Button, Input, Alert) that map `@system/primitives` state hooks onto DOM elements and apply default styling using Tailwind v4.
*   **`@system/patterns`**: High-level, composed SaaS UI layouts (Billing checkout views, settings sidebars). These are composed of `@system/components` and are injected directly into consumer apps via the CLI.
*   **`@system/plugins`**: Optional adapters that bridge UI behaviors with third-party SaaS backends (e.g. Supabase Auth state integration, Stripe Webhook structures).
*   **`@system/cli`**: The execution script delivered via `npx`. Parses consumer app parameters and copies raw TSX patterns into target directories.

---

## 3. Dependency Rules & Boundaries

To prevent circular dependency graphs and maintain package tree-shaking, strict directional boundaries are enforced:

### The Dependency Matrix

| Package | Can Import From | Must NOT Import From |
| :--- | :--- | :--- |
| **`@system/tokens`** | *(Leaf - None)* | Any package in the workspace |
| **`@system/primitives`**| `@system/tokens` | components, patterns, plugins, cli |
| **`@system/components`**| primitives, tokens | patterns, plugins, cli |
| **`@system/patterns`**  | components, primitives, tokens | plugins, cli |
| **`@system/plugins`**   | primitives, tokens | components, patterns, cli |
| **`@system/cli`**       | *(DevOnly assets)* | Any runtime imports |

---

## 4. Import / Export Usage Examples

### Inside `@system/components` (Creating a styled button)
```tsx
// packages/components/src/button.tsx
import * as React from "react";
import { useButton } from "@system/primitives"; // behavior import
import "@system/tokens/theme.css";            // tokens variables link

export function Button({ children, ...props }) {
  const { buttonProps } = useButton(props);
  return (
    <button 
      className="px-4 py-2 bg-brand-primary text-white rounded-brand-md hover:bg-brand-hover focus-visible:ring-2"
      {...buttonProps}
    >
      {children}
    </button>
  );
}
```

### Inside `@system/patterns` (Creating a composite layout)
```tsx
// packages/patterns/src/pricing-card.tsx
import { Button } from "@system/components"; // component import
import { useAuth } from "@system/primitives";   // state validation hook

export function PricingCard({ planName, price }) {
  const { user } = useAuth();
  return (
    <div className="p-6 border rounded-lg bg-back-secondary shadow-sm">
      <h3 className="text-lg font-bold">{planName}</h3>
      <p className="mt-2 text-2xl font-extrabold">{price}</p>
      <Button disabled={!user} onClick={triggerCheckout}>
        Get Started
      </Button>
    </div>
  );
}
```
