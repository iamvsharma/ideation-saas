# Shared Type System Architecture

This document defines the layout, composition, and consumption strategy for shared TypeScript declarations across packages, preventing type duplication while avoiding coupling bottlenecks.

---

## 🗂️ Type Workspace Layout

```text
packages/types/
├── src/
│   ├── index.ts              # Global exports aggregator
│   ├── theme.ts              # Theme schema and token interfaces
│   ├── plugin.ts             # Pluggable extension hook definitions
│   └── common.ts             # Common UI properties (BaseProps, size maps)
├── package.json              # Typings package manifest (type-only package)
└── tsconfig.json             # TS Config extending tsconfig.base.json
```

---

## 1. Core Example Types

### Common UI Types (`src/common.ts`)
Common properties inherited by atomic elements:
```typescript
import * as React from "react";

// Standard props inherited by all UI components
export interface BaseUIProps {
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  testId?: string;
}

// Allowed variant scales for layout elements
export type ComponentSize = "sm" | "md" | "lg" | "xl";
export type BrandVariant = "primary" | "secondary" | "danger" | "ghost";
```

### Plugin Interfaces (`src/plugin.ts`)
Contracts for the modular plugin architecture:
```typescript
export interface SystemContext {
  theme: string;
  user?: { id: string; role: string };
  registerHook: (name: string, callback: (...args: any[]) => any) => void;
  executeHook: <T = any>(name: string, ...args: any[]) => T;
}

export interface PluggableModule {
  name: string;
  version: string;
  onInitialize?: (context: SystemContext) => void | Promise<void>;
  onDestroy?: () => void;
}
```

---

## 2. Import and Distribution Strategy

To ensure optimal performance and tree-shaking capability, the types package is treated as a **compile-time-only asset**:

*   **DevDependency Bindings**: Packages (like `@system/components` or `@system/patterns`) reference `@system/types` as a `devDependency` rather than a standard runtime dependency.
*   **Compile-time Stripping**: Since `@system/types` contains only TypeScript interfaces and type definitions (no JavaScript runtime code), `tsup` completely strips references during the build phase. This prevents extra weight from bloating the final npm bundle.

---

## 3. Versioning Strategy

We enforce a strict semantic versioning (SemVer) model:

*   **Patch Bumps (`0.1.X`)**: Used for adding non-breaking utility types or optional parameter keys.
*   **Minor Bumps (`0.X.0`)**: Used for introducing new type interfaces (e.g. adding a new hook definition).
*   **Major Bumps (`X.0.0`)**: Used for breaking contracts (e.g. renaming properties inside `SystemContext`). 
    *   *System Guardrail*: The CLI checks the version of `@system/types` inside the target application's configuration before injecting new patterns, preventing code mismatches.

---

## 4. Anti-Patterns to Avoid

### ❌ Packaging Runtime Code in Types
*   *The Anti-Pattern*: Adding helper objects, formatters, or default configurations inside `@system/types`.
*   *Why it's bad*: It forces the types package to produce a compiled JavaScript runtime chunk, causing import bloat and violating the compile-time-only rule.
*   *Correction*: Move helpers to `@system/primitives` or `@system/tokens`.

### ❌ Circular Workspace Reference Imports
*   *The Anti-Pattern*: Importing component types (e.g. importing `ButtonProps` from `@system/components` into `@system/types`).
*   *Why it's bad*: It breaks directional import trees and introduces circular dependency paths.
*   *Correction*: Core interfaces live in `@system/types`. Local component props inherit from them, rather than the other way around.
