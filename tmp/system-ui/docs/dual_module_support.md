# Dual Module Support: ESM & CommonJS Configuration

This document specifies the conditional exports configuration, output bundle directory mapping, and consumer import resolution strategy to support modern ES Modules (ESM) and legacy CommonJS (CJS) targets concurrently.

---

## 🔁 Consumer Import Routing Flow

```mermaid
graph TD
    Consumer["Consumer Application"] --> ImportStyle{Import Syntax}
    
    ImportStyle -->|import { Button } from '@system/components'| ESMRouting["Read exports -> import"]
    ESMRouting -->|Target Resolved| ESMFile["dist/button.mjs (ES Module)"]
    
    ImportStyle -->|const { Button } = require('@system/components')| CJSRouting["Read exports -> require"]
    CJSRouting -->|Target Resolved| CJSFile["dist/button.js (CommonJS)"]
    
    TypeScriptCompiler["tsc Type Resolver"] --> TypeRouting["Read exports -> types"]
    TypeRouting -->|Target Resolved| DTSFile["dist/button.d.ts (Declaration Map)"]
```

---

## 1. Package Configuration (`package.json`)

To support dual module resolution, each package exposes a conditional `exports` map matching modern ESM and CJS formats:

```json
{
  "name": "@system/components",
  "version": "0.1.0",
  "private": false,
  // 1. Legacy fallback entry points (older Node/bundler support)
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  // 2. Modern Conditional Exports Map
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "default": "./dist/index.js"
    },
    "./button": {
      "types": "./dist/button.d.ts",
      "import": "./dist/button.mjs",
      "require": "./dist/button.js"
    }
  }
}
```

> [!IMPORTANT]
> **Exports Key Order**: The order of keys inside the `"exports"` conditional maps is critical. The `"types"` key **must** always come first, followed by `"import"`, and then `"require"`. Placing `"types"` at the bottom will cause TS type resolution to fail in some bundler setups.

---

## 2. Build Output Directory Structure

Running `tsup` generates files in the `dist` directory corresponding to the package setup:

```text
packages/components/dist/
├── button.d.ts      # TypeScript definitions for button
├── button.js        # CommonJS format (CJS) output for button
├── button.mjs       # ES Module format (ESM) output for button
├── index.d.ts       # Global package types mapping
├── index.js         # Global package CommonJS index
└── index.mjs        # Global package ES Module index
```

---

## 3. How Imports Work in Consumer Frameworks

*   **Next.js (App Router / RSC)**: Next.js resolves packages via ESM (`.mjs`) files, enabling Server Components (RSC) to render modules without runtime CommonJS wrappers.
*   **Vite**: Resolves the `"import"` field (`.mjs`) and optimizes it using `esbuild` for fast local development.
*   **Legacy Node.js Applications**: Resolves files using the `"require"` field (`.mjs` modules cannot be imported via `require`), accessing the compiled `.js` files.

---

## 4. Common Pitfalls & Guardrails

*   **The Dual Package Hazard**:
    *   *The Problem*: If a consumer imports both the ESM and CJS versions of a library in the same app, the library is loaded twice, duplicating module states.
    *   *The Solution*: We keep our `@system/primitives` and `@system/tokens` libraries stateless. Context states (like keyboard mappings) are injected using React Context, relying on the host React instance to handle states.
*   **Mismatched File Extensions**:
    *   *The Problem*: Bundlers throwing errors when trying to load ESM files containing CommonJS syntax.
    *   *The Solution*: `tsup` compiles ESM outputs with the explicit `.mjs` extension and CJS outputs with `.js`.

---

## 5. Compatibility Verification Strategy

We verify packaging compatibility using two validation layers:

### Step A: Programmatic Linting (via publint)
Run the `publint` tool on each package directory to inspect compatibility configurations:
```bash
# Verify config correctness for npm publishing
npx publint
```

### Step B: Build Validation Sandbox
Validate packaging using two sandbox packages under `/apps`:
1.  **`/apps/sandbox-vite`**: Imports ESM components and compiles them using Vite to verify ESM builds.
2.  **`/apps/sandbox-next`**: Imports components in Next.js Server Components and Client Components to check SSR/RSC compatibility.
