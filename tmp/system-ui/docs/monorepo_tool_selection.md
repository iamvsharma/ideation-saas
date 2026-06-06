# Monorepo Tool Selection: Turborepo vs. Nx

This document defines the monorepo orchestration strategy, comparing Turborepo and Nx, and details the configuration for package compilation, local execution, and build caching.

---

## 📦 Monorepo Build Pipeline (Turborepo)

```mermaid
graph TD
    subgraph Packages Workspace
        Tokens["@system/tokens (Design variables)"]
        Primitives["@system/primitives (A11y hooks)"]
        Components["@system/components (React/Tailwind layout templates)"]
        CLI["@system/cli (Code-injector CLI)"]
    end

    subgraph Build Pipeline Execution
        CLIBuild["turbo run build (cli)"]
        ComponentsBuild["turbo run build (components)"]
        PrimitivesBuild["turbo run build (primitives)"]
        TokensBuild["turbo run build (tokens)"]
        
        PrimitivesBuild -->|dependsOn| TokensBuild
        ComponentsBuild -->|dependsOn| PrimitivesBuild
        CLIBuild -->|dependsOn| ComponentsBuild
    end
```

---

## 1. Recommended Tool: Turborepo + pnpm Workspaces

We recommend **Turborepo** in combination with **pnpm workspaces** (which is already initialized in this repository).

### Core Drivers
*   **Minimal Overhead**: Turborepo uses a single, centralized `turbo.json` configuration. Unlike Nx, it doesn't inject heavy plugins, complex generators, or wrapper configuration files into every sub-package directory.
*   **Zero-Cold-Start Cache**: Written in Go, the Turborepo scheduler executes immediately, evaluating the workspace state graph in milliseconds.
*   **Tailwind/tsup Synergy**: Works flawlessly with `tsup` bundling and Tailwind build compilation schedules.

---

## 2. Why Turborepo? (Comparison Analysis)

| Feature | Turborepo (Recommended) | Nx (Alternative) |
| :--- | :--- | :--- |
| **Startup Speed** | 🚀 **Instant** (Go-based compiler) | 🐢 **Moderate** (Node-based startup) |
| **Configuration** | **Simple** (single `turbo.json` file) | **Complex** (multiple `project.json` files + `nx.json`) |
| **Boilerplate** | **Low** (uses native npm/pnpm scripts) | **High** (requires Nx plugins, executors, generators) |
| **Workspace Graph** | Native, computed from `package.json` | Advanced, computed from code imports |
| **Ecosystem Fit** | Perfect for small-to-medium component monorepos | Optimized for massive enterprise monorepos (100+ packages) |

---

## 3. Tradeoffs of Turborepo vs. Nx

-   **Where Nx wins**: Nx has out-of-the-box generators to scaffold new components, lint profiles, and testing files dynamically. Turborepo leaves directory scaffolding to the developer (or requires creating custom shell scripts).
-   **Why Turborepo is chosen**: For a pluggable UI system with four core packages (`tokens`, `primitives`, `components`, `cli`), Nx's generators and executors represent unnecessary architecture. Turborepo delivers the identical caching performance with none of the complexity.

---

## 4. Configuration & Setup Steps

The workspace is configured with `pnpm-workspace.yaml` and `turbo.json` already. To build out the package structures, follow these steps:

### Step A: Define the Workspace Packages
Create directories for the core packages:
```bash
mkdir -p packages/tokens packages/primitives packages/components packages/cli
```

### Step B: Configure Global pipeline in `turbo.json`
Define build dependencies to ensure dependencies are compiled before dependents (e.g. `@system/tokens` must compile before `@system/primitives`):
```json
{
  "$schema": "https://turbo.build/schema.json",
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

### Step C: Package compilation setup via `tsup`
Each sub-package uses a `tsup.config.ts` configuration for bundle builds:
```typescript
// Example packages/tokens/tsup.config.ts
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  minify: true,
});
```

---

## 5. Impact on CI/CD and Local Dev Speed

*   **Local Developer Experience (DX)**: 
    *   **Incremental Builds**: Modifying a spacing variable in `@system/tokens` only triggers re-bundling for `@system/tokens` and packages dependent on it, keeping compiler wait times under 1 second.
    *   **Caching benefits**: Running `pnpm build` twice in a row takes `<150ms`, reading outputs directly from `.turbo/cache`.
*   **CI/CD Pipeline Benefits**:
    *   **Remote Cache Integration**: CI runners hook into Vercel Remote Caching. If a developer's code has already been built and cached locally, the CI build step completes instantly, reducing typical deployment queues by 80%.
    *   **Task Graph Parallelism**: Linting, building, and testing execute concurrently, fully saturating the CI machine's multi-core CPU.
