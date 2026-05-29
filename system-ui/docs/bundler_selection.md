# Bundler Selection: tsup vs. Vite (Library Mode)

This document defines the library bundling strategy, comparing tsup and Vite, and outlines the production configuration and build pipeline flow for compile-time optimization.

---

## ⚙️ Compilation & Bundling Flow

```mermaid
graph TD
    SourceFiles["Source Files (TSX / TS)"] -->|1. Parse and strip types| Esbuild["esbuild Compiler (Rust/Go)"]
    SourceFiles -->|2. Generate types (Parallel)| Tsc["tsc Compiler"]
    
    Esbuild -->|Fast Transpilation| Dist["dist/"]
    Tsc -->|Declaration files| Dist
    
    Dist -->|Output A| ESM["ESM (.mjs / ES6+)"]
    Dist -->|Output B| CJS["CommonJS (.js / ES5)"]
    Dist -->|Output C| DTS["Definitions (.d.ts)"]
```

---

## 1. Recommended Bundler: tsup (Powered by esbuild)

We select **tsup** as our primary library bundler across all package types in the monorepo.

### Core Reasons
*   **Speed**: Powered by `esbuild`, `tsup` transpiles TS/TSX files up to 100x faster than traditional Rollup or Webpack bundlers.
*   **Zero-Config TypeScript**: Compiles TSX files and generates matching `.d.ts` types with simple command flags (no plugin chains needed).
*   **First-Class Multi-Entry & Code-Splitting**: Native support for splitting chunks when exporting multiple components (e.g. `@system/components/button`, `@system/components/input`), which is critical for tree-shaking in host apps.

---

## 2. tsup vs. Vite Library Mode Comparison

| Feature | tsup (Recommended) | Vite Library Mode (Alternative) |
| :--- | :--- | :--- |
| **Bundling Engine** | `esbuild` (Go-based, lightning fast) | `Rollup` (JavaScript-based, slower builds) |
| **Type Generation** | Built-in (`--dts` flag) | Requires external plugin (`vite-plugin-dts`) |
| **Configuration** | Minimal to zero config | Verbose (requires mapping rollup options, externals) |
| **Code Splitting** | Native ESM chunk splitting | Harder to configure with multiple entry points |
| **Best For** | Multi-entry utility/component libraries | Applications and single-entry wrapper libraries |

---

## 3. Configuration Example: `tsup.config.ts`

This production configuration is applied to our `@system/components` package to support tree-shaking and multi-entry exports:

```typescript
import { defineConfig } from "tsup";

export default defineConfig({
  // 1. Entry point mapping (supports wildcard globs for multi-export bundling)
  entry: ["src/button.tsx", "src/input.tsx", "src/index.ts"],
  
  // 2. Dual output bundling
  format: ["cjs", "esm"],
  
  // 3. Types and sourcemap outputs
  dts: true,
  sourcemap: true,
  
  // 4. Cleanup and optimization
  clean: true,
  minify: true,
  splitting: true, // Enables ES modules chunk-splitting
  
  // 5. Package containment
  external: ["react", "react-dom"], // Peer dependencies are not bundled
  
  // 6. Treeshaking tag
  treeshake: true,
});
```

---

## 4. Build Pipeline Flow

When building the workspace, Turborepo coordinates tasks in this order:

1.  **Dependency Checking**: Turborepo evaluates package relations and builds the bottom-level leaf (`@system/tokens`) first.
2.  **Transpilation Cycle**: `tsup` executes `esbuild` to strip TypeScript typings and compile the JSX markup down to target JS files (`.js`, `.mjs`).
3.  **Type Extraction**: In parallel, `tsup` invokes `tsc` in type-only mode to extract `.d.ts` declaration maps and writes them to the `dist/` directory.
4.  **Tree-shaking Validation**: The host application's bundler inspects the `"sideEffects": false` flag inside the package file, discarding unused modules from the final production bundle.

---

## 5. Architectural Tradeoffs

*   **Esbuild Type Checking Limitation**: `esbuild` compiles files by stripping TypeScript types directly without validating them. To make sure bad types don't ship to production, we must execute type verification (`tsc --noEmit`) in our linting and CI cycles separately.
*   **Vite's Plugin Ecosystem**: Vite (via Rollup) has a larger ecosystem of custom build plugins (e.g. image compression, legacy browser polyfills). However, since we are building standard ESM React libraries rather than production apps, we prioritize compilation speed over plugin variety.
