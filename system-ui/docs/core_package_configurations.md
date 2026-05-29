# Core Package Configurations

This document details the configuration strategy, packaging structure, and build compilation targets for each package in the monorepo workspace.

---

## 📦 Bundling and Compiling Strategy

```mermaid
graph LR
    SourceCode["Source Files (src/*.ts, src/*.tsx)"] -->|tsup compilation| Bundler["tsup Bundler"]
    Bundler -->|Target: CJS (CommonJS)| CJSOutput["dist/*.js"]
    Bundler -->|Target: ESM (ES Modules)| ESMOutput["dist/*.mjs"]
    Bundler -->|Target: DTS (Declarations)| TSOutput["dist/*.d.ts"]
```

*   **Tree-shaking**: All packages are configured with `"sideEffects": false` to allow tree-shaking by host bundlers (Webpack, Vite, Turbopack).
*   **Dual Bundling**: We output both ESM (`.mjs`) and CommonJS (`.js`) files using `tsup` for backward compatibility.
*   **TypeScript declaration map**: Dynamic type generation (`dts: true`) creates matching `.d.ts` declaration maps.

---

## 1. Package: `@system/tokens`

Configures the base styling variables and HSL palette.

### `package.json` Structure
```json
{
  "name": "@system/tokens",
  "version": "0.1.0",
  "private": false,
  "sideEffects": false,
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "default": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts --clean"
  }
}
```

### Dependency Strategy
*   **Direct**: None.
*   **Peer**: None. Operates as an independent, lightweight design tokens library.

### Example Exported API (`src/index.ts`)
```typescript
export const tokens = {
  colors: {
    brandPrimary: "var(--sys-color-brand-primary)",
    brandHover: "var(--sys-color-brand-hover)",
    backSurface: "var(--sys-color-bg-surface)",
  },
  spacing: {
    gutter: "var(--sys-spacing-brand-gutter)",
    sm: "0.5rem",
    md: "1rem",
  }
} as const;
```

---

## 2. Package: `@system/primitives`

Provides headless accessibility behavior handlers and active focus trackers.

### `package.json` Structure
```json
{
  "name": "@system/primitives",
  "version": "0.1.0",
  "private": false,
  "sideEffects": false,
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "default": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts --clean"
  },
  "dependencies": {
    "@system/tokens": "workspace:*"
  },
  "peerDependencies": {
    "react": ">=18",
    "react-dom": ">=18"
  }
}
```

### Dependency Strategy
*   **Direct**: `@system/tokens` (imports token maps internally).
*   **Peer**: React is defined as a peer dependency (`>=18`) to prevent duplicate React instances from loading in host apps.

### Example Exported API (`src/index.ts`)
```typescript
import { useState, HTMLAttributes } from "react";

export function useButton(props: any) {
  const [isPressed, setIsPressed] = useState(false);

  const buttonProps: HTMLAttributes<HTMLButtonElement> = {
    role: "button",
    tabIndex: 0,
    onKeyDown: (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setIsPressed(true);
      }
    },
    onKeyUp: () => setIsPressed(false)
  };

  return { buttonProps, isPressed };
}
```

---

## 3. Package: `@system/components`

Contains atomic Tailwind v4 visual components.

### `package.json` Structure
```json
{
  "name": "@system/components",
  "version": "0.1.0",
  "private": false,
  "sideEffects": false,
  "exports": {
    "./button": {
      "types": "./dist/button.d.ts",
      "import": "./dist/button.mjs",
      "require": "./dist/button.js",
      "default": "./dist/button.js"
    }
  },
  "scripts": {
    "build": "tsup src/button.tsx --format cjs,esm --dts --clean"
  },
  "dependencies": {
    "@system/primitives": "workspace:*",
    "@system/tokens": "workspace:*"
  },
  "peerDependencies": {
    "react": ">=18",
    "react-dom": ">=18"
  }
}
```

### Dependency Strategy
*   **Direct**: `@system/primitives` (workspace hook logic), `@system/tokens` (workspace CSS variables).
*   **Peer**: `react` and `react-dom`.

### Example Exported API (`src/button.tsx`)
```tsx
import * as React from "react";
import { useButton } from "@system/primitives";

export function Button({ children, ...props }) {
  const { buttonProps } = useButton(props);
  return (
    <button className="px-4 py-2 bg-brand-primary rounded" {...buttonProps}>
      {children}
    </button>
  );
}
```

---

## 4. Package: `@system/patterns`

Assembles multiple atomic components into complete layout patterns.

### `package.json` Structure
```json
{
  "name": "@system/patterns",
  "version": "0.1.0",
  "private": false,
  "sideEffects": false,
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "default": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup src/index.tsx --format cjs,esm --dts --clean"
  },
  "dependencies": {
    "@system/components": "workspace:*"
  },
  "peerDependencies": {
    "react": ">=18",
    "react-dom": ">=18"
  }
}
```

### Dependency Strategy
*   **Direct**: `@system/components` (workspace dependency).
*   **Peer**: `react` and `react-dom`.

### Example Exported API (`src/index.tsx`)
```tsx
import * as React from "react";
import { Button } from "@system/components/button";

export function StandardAlertCard({ title, onConfirm }) {
  return (
    <div className="p-4 border rounded bg-back-surface shadow">
      <h2 className="text-lg font-bold">{title}</h2>
      <Button onClick={onConfirm}>Confirm Action</Button>
    </div>
  );
}
```

---

## 5. Package: `@system/plugins`

Extends runtime setups with middleware and data hooks.

### `package.json` Structure
```json
{
  "name": "@system/plugins",
  "version": "0.1.0",
  "private": false,
  "sideEffects": false,
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "default": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts --clean"
  },
  "dependencies": {
    "@system/patterns": "workspace:*"
  },
  "peerDependencies": {
    "react": ">=18",
    "react-dom": ">=18"
  }
}
```

### Dependency Strategy
*   **Direct**: `@system/patterns` (composes patterns).
*   **Peer**: `react` and `react-dom`.

### Example Exported API (`src/index.ts`)
```typescript
export function AuthPlugin(config: { redirect: string }) {
  return {
    name: "auth-supabase",
    onInit: (ctx: any) => {
      ctx.registerHook("auth-redirect", () => config.redirect);
    }
  };
}
```
