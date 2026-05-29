# Tree-Shaking Configuration & Guidelines

This document outlines the tree-shaking configuration, code structures, export rules, and validation routines required to ensure unused components are completely pruned during host application builds.

---

## 🌳 Tree-Shaking Evaluation Flow

```mermaid
graph TD
    ConsumerCode["import { Button } from '@system/components'"] --> Bundler["Host Bundler (Vite / Next.js / Webpack)"]
    Bundler --> InspectSideEffects["Inspect package.json -> sideEffects: false"]
    
    InspectSideEffects -->|File is side-effect free| MatchImports["Identify target exports: Button"]
    MatchImports -->|Prune Unused| KeepButton["Keep Button in final JS bundle"]
    MatchImports -->|Prune Unused| DropInput["Discard Input and dialog codes"]
    
    InspectSideEffects -->|Has side-effects / Raw CSS| KeepAll["Keep entire library bundle (No pruning)"]
```

---

## 1. Package Configuration (`package.json`)

To enable tree-shaking, we configure the library packages to indicate they are free of side-effects, with exceptions for stylesheet variables:

```json
{
  "name": "@system/components",
  "version": "0.1.0",
  // 1. Declare side-effects profile (CSS files must be declared as they have side-effects)
  "sideEffects": [
    "**/*.css"
  ],
  // 2. Map ES module targets
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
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

---

## 2. Code Structure Guidelines

*   **Export ES6 syntax only**: Use pure ES `import` and `export` statements in library source files. Avoid using CommonJS `require()` or `module.exports` internally.
*   **Decouple side-effect operations**: Do not perform calculations, invoke APIs, or edit global objects (like window prototypes) during module initialization.
*   **Mark side-effect-free setups as pure**: If executing helper utilities during declaration is necessary, prefix the call with the `/* @__PURE__ */` compiler hint.

---

## 3. Do’s and Don’ts

### 👍 Do
*   Use named exports instead of default object exports.
*   Separate global style sheet imports (`import "./theme.css"`) from functional components, or configure them clearly in the `sideEffects` whitelist array.
*   Use `tsup` code-splitting options to ensure compilation produces isolated module chunks rather than a single monolithic output.

### 👎 Don't
*   **Don't export wrapper objects**: E.g., `export default { Button, Input, Modal }`.
*   **Don't run global initialization logic**: Avoid running setup calls directly in the root scope of component files.
*   **Don't modify global prototypes**: Do not attach functions to native class elements like `Array.prototype` or `Window`.

---

## 4. Good vs. Bad Export Comparison

### ❌ Non-Shakeable Export (Avoid)
```tsx
// packages/components/src/index.ts
import { Button } from "./button";
import { Input } from "./input";

const componentsList = {
  Button,
  Input
};

// Host bundlers cannot tree-shake this. 
// Importing 'Button' forces the entire componentsList (including Input) to load.
export default componentsList;
```

###  Shakeable Named Export (Good)
```tsx
// packages/components/src/index.ts

// Named exports allow bundlers to parse AST scopes.
// If the consumer only imports Button, Input is discarded.
export { Button } from "./button";
export { Input } from "./input";
```

###  Executing pure annotations (Good)
```typescript
// Helper execution marked as side-effect free
export const parsedMetadata = /* @__PURE__ */ parseTokensSchema(tokens);
```

---

## 5. Tree-Shaking Validation Strategy

To verify that tree-shaking is functioning correctly and pruning unused code, run these checks:

### Step A: Build a Test Project
Create a simple sandbox application using Vite. Import a single component from the library:
```tsx
import { Button } from "@system/components";

export function App() {
  return <Button>Click me</Button>;
}
```

### Step B: Generate Build Source Map Analyzer
Compile the test project, outputting sourcemaps, and inspect using `rollup-plugin-visualizer`:
```bash
# Analyze visual dependencies bundle map
pnpm build --analyze
```

### Step C: Inspect the Compiled Outputs
Verify that code for other components (like `Input` or `Dialog`) does not appear anywhere in the output JS file.
