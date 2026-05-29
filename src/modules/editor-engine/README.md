# Pluggable Headless Editor Engine Module

A production-grade, headless, framework-agnostic editor engine wrapper. Designed to work seamlessly in a **Next.js App Router** environment and architected to be published as a self-contained `@org/editor-engine` NPM package.

---

## 🎯 Architecture Overview

This module uses a combination of **Clean Architecture** and **Feature-Sliced Design (FSD)**. The core logic is completely divorced from the UI framework (React) and the DOM, while a lightweight React Adapter Hook layer provides smooth state subscription and lifecycle bindings.

```mermaid
graph TD
    Consumer[Next.js UI Pages/Components] -->|Imports Only From| PublicAPI[index.ts Public Boundary]
    
    subgraph EditorEngineModule["modules/editor-engine/"]
        PublicAPI --> Hooks[hooks/ React Adapters]
        PublicAPI --> Core[core/ Headless Engine]
        PublicAPI --> Commands[commands/ Action Suite]
        PublicAPI --> Plugins[plugins/ Lifecycle Manager]
        PublicAPI --> Config[config/ Defaults]
        
        Hooks --> Core
        Hooks --> Types[types/ Interfaces]
        Commands --> Core
        Plugins --> Types
        Core --> Config
        Core --> Extensions[extensions/ Nodes & Marks]
    end
```

---

## 📦 Directory Structure

```bash
modules/editor-engine/
├── core/                # Framework-agnostic TipTap wrapper & runtime loops
│   ├── createEditorInstance.ts # SSR-safe core wrapper function
│   ├── initEditor.ts    # Single entrypoint orchestrator factory
│   ├── EditorEngine.ts  # Headless engine orchestrator class
│   ├── ssr.ts           # Next.js SSR and server compilation guards
│   └── index.ts         # Core exports
├── extensions/          # Extension configurations, nodes, and marks
│   ├── default-extensions.ts # getBaseExtensions() dynamic configuration & StarterKit wrapper
│   ├── heading.ts       # createHeadingExtension() levels, style mapping & SEO slug anchors
│   ├── paragraph.ts     # createParagraphExtension() custom classes & line-height inline styles
│   ├── image.ts         # createImageExtension() alt, loading, alignments & semantic figure captions
│   ├── list.ts          # createListExtensions() bullets, ordered & task checklists styling
│   ├── registry.ts      # getDefaultExtensions() centralized manage, toggle, and override suite
│   └── index.ts         # Extension exports
├── commands/            # Standardized text manipulation actions
│   ├── formatting.ts    # Bold, Italic, Strike, Formatting clear controls
│   ├── insert.ts        # Link, Image, HorizontalRule insertion actions
│   ├── block.ts         # Heading levels, paragraph transitions, ordered/bullet/checklist toggles
│   ├── factory.ts       # createCommands() centralized commands generator factory
│   └── index.ts         # Commands exports
├── plugins/             # Extensible plugin/middleware system
│   ├── PluginManager.ts # Legacy lifecycle dispatcher
│   ├── register.ts      # registerPlugins() dynamic validator and compiler
│   ├── seo-plugin.ts    # createSEOPlugin() real-time metrics & keyword analyzer
│   ├── ai-plugin.ts     # createAIPlugin() custom programmable AI helper action builder
│   └── index.ts         # Plugins exports
├── hooks/               # Next.js-bound React Adapter layer
│   ├── useEditorEngine.ts # React mounting, unmounting, & React 18 Strict guards
│   ├── useEditorState.ts  # Performance-tuned selective state selectors
│   └── index.ts         # Hooks exports
├── config/              # Default configuration constants and bounds
│   ├── defaults.ts      # Default contents, editable defaults, and limits
│   └── index.ts         # Config exports
├── types/               # Clean TypeScript definitions and contracts
│   ├── engine.ts        # Core engine and state interfaces
│   ├── plugins.ts       # Plugin contexts and lifecycle hooks
│   └── index.ts         # Types exports
└── index.ts             # Public API boundary (Barrel File)
```

---

## 🚫 Import Boundary & Dependency Rules

To maintain high reusability and make it trivial to publish this module as a package later, strict boundaries are enforced:

1. **Strict Public API (`index.ts`)**:
   - Consumer applications must **only** import from the root level (e.g., `import { useEditorEngine } from "@/modules/editor-engine"`).
   - Deep imports (e.g., `import { EditorEngine } from "@/modules/editor-engine/core/EditorEngine"`) are **forbidden** and will break FSD boundaries.
2. **Framework Isolation**:
   - Files inside `core/`, `extensions/`, `commands/`, and `plugins/` **must not** import React, Next.js components, or DOM APIs globally.
   - All references to browser features must be gated using `isBrowser()` or `runInBrowser()` utilities from `core/ssr`.
3. **Downward-Only Architecture Flow**:
   - Pure directories like `types/` and `config/` can be imported anywhere.
   - Core directories like `core/` can import from `extensions/`, `config/`, and `types/`.
   - React Adapter layers (`hooks/`) can import from `core/`, `types/`, `config/`, `commands/`, and `plugins/`.
   - Core files **must never** import from `hooks/`.
4. **Rule of Zero External Knowledge (Consumer App Isolation)**:
   - **CRITICAL INVARIANT**: The `editor-engine` has **absolutely zero knowledge** of the consumer application.
   - Under no circumstances is the `editor-engine` allowed to import *anything* from outside its own folder (e.g., no imports from `@/app`, `@/components`, `@/lib`, `@/db`, `@/styles`, or other feature modules).
   - Any external configurations, styles, custom nodes, or callbacks must be injected into the engine at runtime via dependency injection (such as through options passed to the core class or hook), ensuring the module is 100% self-contained and ready for immediate NPM publishing.

---

## ⚡ Next.js App Router & SSR Safety Rules

TipTap and ProseMirror rely heavily on the DOM (`window`, `document`, `Element`). If executed naively on a server, Next.js compilation or initial page load will crash.

1. **Runtime Safe Guards**:
   All core instantiations must run conditionally. Our `core/ssr.ts` provides clean hooks to ensure safety:
   ```typescript
   import { isBrowser } from "../core/ssr";
   
   if (isBrowser()) {
     // Execute DOM-sensitive constructor
   }
   ```
2. **"use client" Boundary**:
   All adapter hooks inside `hooks/` explicitly carry the `"use client"` directive, establishing a client-side subtree boundary for Next.js.
3. **Strict React 18 Double-Effect Mitigation**:
   React 18 in Strict Mode mounts, unmounts, and re-mounts hooks to test for side effects. In standard setups, this causes double editor instantiation. `hooks/useEditorEngine.ts` uses an initialization ref guard to prevent leaks:
   ```typescript
   const isInitializedRef = useRef(false);
   useEffect(() => {
     if (isInitializedRef.current) return;
     isInitializedRef.current = true;
     // ... Instantiate ...
     return () => {
       isInitializedRef.current = false;
     };
   }, []);
   ```

---

## 🛠️ Performance Tuning (Selector-Based Subscription)

A classic mistake in editor design is forcing the parent page to re-render on every keystroke. 
We circumvent this by providing **`useEditorState`**, which allows floating toolbars or sidebars to selectively subscribe to small state slices:

```tsx
// Subscribes only to characterCount change.
// Component will only re-render when characterCount changes, ignoring other keystrokes.
const characterCount = useEditorState(editor, (state) => state.characterCount);
```

---

## 🚀 Standalone NPM Packaging Blueprint

To package and publish this module (e.g., as `@org/editor-engine`), implement the following configuration:

### 1. `package.json` setup
```json
{
  "name": "@org/editor-engine",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "files": [
    "dist"
  ],
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  },
  "dependencies": {
    "@tiptap/core": "^2.0.0",
    "@tiptap/pm": "^2.0.0"
  }
}
```

### 2. High-Performance Build Config (`tsup.config.ts`)
To bundle the engine with high-performance minification, multiple target formats (ESM, CommonJS), and source mapping:
```typescript
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["index.ts"],
  format: ["cjs", "esm"],
  dts: true, // Generate type definitions (.d.ts)
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: true,
  external: ["react", "react-dom"]
});
```
