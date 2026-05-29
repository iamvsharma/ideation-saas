# Hot-Reload Development Playground Architecture

This document defines the architecture, workspace resolution configurations, and developer workflows for our local sandbox environment (`apps/sandbox`), simulating real-world usage of components, patterns, and plugins with instant hot-reloading.

---

## 🔄 Live HMR Integration Flow

```mermaid
graph TD
    Developer["Developer modifies packages/components/src/button.tsx"] -->|File Watcher| Vite["Vite Dev Server (apps/sandbox)"]
    Vite -->|Resolve source via workspace symlink| LiveBundle["Vite HMR runtime"]
    LiveBundle -->|Push update via WebSockets| Browser["Sandbox Browser View"]
    
    subgraph Sandbox Render Layers
        Browser --> TestFrame["Component Sandbox (Test UI variations)"]
        Browser --> PluginConsole["Plugin Sandbox (Simulate Supabase/Stripe states)"]
        Browser --> InjectedTarget["Injected View (Verify CLI scaffolding copy)"]
    end
```

---

## 1. Playground Architecture: Vite + React + TS

For the local sandbox playground, we choose **Vite + React + TypeScript** over Next.js:

### Core Benefits
*   **Compilation Speed**: Vite utilizes `esbuild` to pre-bundle third-party dependencies, resolving workspace modules using native ES modules (ESM) to deliver sub-100ms Hot Module Replacement (HMR).
*   **Direct Path Resolution**: Vite reads source TSX files directly, allowing developers to edit library source code (e.g. inside `packages/components`) and see changes instantly without running a separate build step.
*   **Simulated CLI Target**: The sandbox app includes a simulated target folder (`src/components/ui/`) where developers can run CLI test commands to verify that injected component files render correctly.

---

## 2. Sandbox Folder Structure (`apps/sandbox`)

The sandbox lives inside the `apps` workspace directory:

```text
apps/sandbox/
├── src/
│   ├── main.tsx              # App mount entry point
│   ├── App.tsx               # Main layout (Side-by-side comparison pane)
│   ├── components/
│   │   └── ui/               # Target folder for CLI injection simulations
│   ├── pages/                # Test routes (Dashboards, Onboarding wizards)
│   └── index.css             # Stylesheet linking to Tailwind variables
├── package.json              # Sandbox dependency definitions
└── vite.config.ts            # Vite paths and workspace configurations
```

---

## 3. Monorepo Package Integration

To enable real-time updates when modifying core packages, the sandbox dependencies map to local packages using the workspace protocol:

### `apps/sandbox/package.json`
```json
{
  "name": "sandbox",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build"
  },
  "dependencies": {
    "react": ">=18",
    "react-dom": ">=18",
    // Link directly to local workspace source directories
    "@system/tokens": "workspace:*",
    "@system/primitives": "workspace:*",
    "@system/components": "workspace:*",
    "@system/patterns": "workspace:*"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "typescript": "^5.0.0"
  }
}
```

### `apps/sandbox/vite.config.ts`
To ensure Vite links packages directly to their raw source files rather than compiling them first:
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Direct Vite to compile from source during local development
      "@system/tokens": path.resolve(__dirname, "../../packages/tokens/src"),
      "@system/primitives": path.resolve(__dirname, "../../packages/primitives/src"),
      "@system/components": path.resolve(__dirname, "../../packages/components/src"),
      "@system/patterns": path.resolve(__dirname, "../../packages/patterns/src"),
    },
  },
});
```

---

## 4. Developer Workflows

Developers use the sandbox through this typical workflow:

1.  **Launch Playground**: Run `pnpm dev` from the root workspace. Turborepo spins up the Vite dev server inside `apps/sandbox`.
2.  **Edit Core Library**: Open and modify a component, such as `packages/components/src/button.tsx`.
3.  **Instant Feedback**: The changes compile instantly. Vite hot-reloads the changes in the sandbox browser view in milliseconds.
4.  **CLI Scaffolding Validation**: Run the CLI injector locally to copy a template into `apps/sandbox/src/components/ui/button.tsx` to verify that local modifications resolve successfully within the sandbox layout.
