# Strict TypeScript Architecture Configuration

This document defines the monorepo's TypeScript compilation rules, sharing compiler options across sub-packages via inheritance, and using Project References to optimize compilation speed and developer workspace diagnostics.

---

## 🏗️ TS Compilation Hierarchy

```mermaid
graph TD
    BaseConfig["tsconfig.base.json (Root compiler options)"] -->|Inherits via 'extends'| TokensConfig["packages/tokens/tsconfig.json"]
    BaseConfig -->|Inherits via 'extends'| PrimitivesConfig["packages/primitives/tsconfig.json"]
    BaseConfig -->|Inherits via 'extends'| ComponentsConfig["packages/components/tsconfig.json"]
    
    RootConfig["tsconfig.json (Monorepo orchestrator)"] -->|Build references graph| TokensConfig
    RootConfig -->|Build references graph| PrimitivesConfig
    RootConfig -->|Build references graph| ComponentsConfig
    
    PrimitivesConfig -->|dependsOn projectRef| TokensConfig
    ComponentsConfig -->|dependsOn projectRef| PrimitivesConfig
```

---

## 1. Shared Base Configuration (`tsconfig.base.json`)

To ensure consistent rules across all workspaces, we define a strict base configuration file at the monorepo root:

```json
{
  "compilerOptions": {
    // 1. Target Environment
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    
    // 2. Strict Typings
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "useUnknownInCatchVariables": true,
    "alwaysStrict": true,
    
    // 3. Code Quality Rules
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true, // Prevents accessing index arrays without checking undefined
    
    // 4. Output Typings
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    
    // 5. Interoperability & Safety
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "isolatedModules": true
  }
}
```

---

## 2. Package-Level Configurations

Each sub-package maintains a minimal local configuration file extending the base configuration:

### `@system/primitives` config (`packages/primitives/tsconfig.json`)
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"],
  // Project Reference mapping dependency paths
  "references": [
    { "path": "../tokens" }
  ]
}
```

### `@system/components` config (`packages/components/tsconfig.json`)
```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"],
  "references": [
    { "path": "../primitives" },
    { "path": "../tokens" }
  ]
}
```

---

## 3. Key Compiler Flag Explanations

*   **`strict: true`**: Enforces strict type-checking, catching potential runtime bugs during writing.
*   **`noUncheckedIndexedAccess: true`**: Forces developers to handle `undefined` values when looking up objects or arrays by key/index, preventing common `"Cannot read property of undefined"` crashes.
*   **`moduleResolution: "Bundler"`**: The modern resolution standard for apps utilizing Vite, Next.js, or tsup. Ensures TypeScript respects the custom `exports` field declared in `package.json` configurations.
*   **`isolatedModules: true`**: Enforces rules required by single-file transpilers (like `esbuild` and `swc`). This ensures that files can be compiled independently without reading the entire type graph, optimizing compilation speeds.

---

## 4. Architectural Benefits for Large-Scale Monorepos

1.  **Fast Builds with Project References**: By running `tsc --build` from the root, TypeScript computes the package dependency graph, compiling only files that have changed and skipping unchanged builds.
2.  **Shared Types Resolution**: IDEs resolve references in real-time. Changes made inside `@system/tokens` instantly propagate to `@system/components` without requiring a compile step.
3.  **Strict Contract Validation**: Ensures third-party packages or plugin developers conform to specific typings interfaces.
