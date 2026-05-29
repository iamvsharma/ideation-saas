# Plugin-First Architecture Design

This document details the architectural specifications for the pluggable extension system, covering both build-time CLI code generation and runtime behavior injection.

---

## 🔌 Plugin System Topology

```mermaid
graph TD
    CLI["npx @system-ui/cli add [plugin]"] -->|1. Resolves Plugin npmPkg| Registry["npm / Github Package Registry"]
    Registry -->|2. Downloads| LocalCache[".cache / temporary space"]
    
    subgraph Build-Time Action
        LocalCache -->|3. Executes cli.onInstall| CLIProcessor["Code Injector (AST Modifier)"]
        CLIProcessor -->|Injects TSX / extends system-ui.json| HostApp["Host Codebase"]
    end
    
    subgraph Runtime Injection
        HostApp -->|Loads Provider| RuntimePluginRegistry["Runtime Plugin Manager"]
        RuntimePluginRegistry -->|Wraps App| Providers["Context Providers (Auth, Billing)"]
    end
```

---

## 1. Plugin Architecture Overview

The pluggable UI architecture splits plugin lifecycles into two distinct execution environments:

1.  **Build-Time Plugins (CLI-driven)**: Triggered via CLI scaffolding tasks (`npx @system-ui/cli add`). These plugins dynamically inject visual component templates (TSX), append dependencies to target `package.json` configurations, generate route folders, and verify local project configs.
2.  **Runtime Plugins (Framework-driven)**: Framework-native React wrapper components and context providers. These run on the client, managing state sync, background auth lifecycles, and event streams. They support dynamic code splitting and lazy loading of weightier features (like checkout modal components).

---

## 2. Plugin Interface (Code-Level)

All ecosystem plugins must implement the following TypeScript definitions:

```typescript
export interface CliContext {
  hostPath: string;
  framework: "nextjs" | "vite";
  injectFile: (targetPath: string, sourceContent: string) => Promise<void>;
  installDependency: (packageName: string, isDev?: boolean) => Promise<void>;
  updateTheme: (themeConfig: Record<string, string>) => Promise<void>;
  log: (message: string, type?: "info" | "success" | "warning" | "error") => void;
}

export interface RuntimeContext {
  registerHook: (hookName: string, callback: Function) => void;
  registerProvider: (provider: React.ComponentType<any>) => void;
  getModuleConfig: (moduleName: string) => Record<string, any>;
}

export interface SystemPlugin {
  name: string;
  version: string;
  
  // 1. Build-time CLI Hooks
  cli?: {
    onInstall: (ctx: CliContext) => Promise<void>;
    onUninstall?: (ctx: CliContext) => Promise<void>;
    onVerify?: (ctx: CliContext) => Promise<void>;
  };

  // 2. Runtime Framework Hooks
  runtime?: {
    onInit?: (ctx: RuntimeContext) => void;
    providers?: React.ComponentType<any>[]; // Context wrappers injected around root layout
    middleware?: (req: Request, res: Response) => Promise<boolean | void>;
  };
}
```

---

## 3. Registration System

### A. CLI Registration (`system-ui.json`)
The CLI acts as the build-time coordinator. Installing a plugin appends details to `system-ui.json` in the root workspace:

```json
{
  "framework": "nextjs",
  "plugins": {
    "@system-ui/plugin-supabase-auth": {
      "version": "1.2.0",
      "config": {
        "userRedirectPath": "/dashboard"
      }
    }
  }
}
```

### B. Runtime Bootstrapping (`layout.tsx` / `_app.tsx`)
On the client side, the root `SystemProvider` bootstraps and wraps the app in the plugin's context layer:

```tsx
import { SystemProvider } from "@system/primitives";
import { SupabaseAuthPlugin } from "@system-ui/plugin-supabase-auth";

const plugins = [
  SupabaseAuthPlugin({ redirectPath: "/dashboard" })
];

export default function RootLayout({ children }) {
  return (
    <SystemProvider plugins={plugins}>
      {children}
    </SystemProvider>
  );
}
```

---

## 4. Example Plugins

### Example A: Supabase Authentication (`@system-ui/plugin-supabase-auth`)
*   **Build-time Action**:
    1.  Downloads `@supabase/supabase-js`.
    2.  Injects a pre-configured database connector client to `lib/supabaseClient.ts`.
    3.  Copies templates: `components/ui/login-card.tsx` and `components/ui/profile-menu.tsx`.
*   **Runtime Action**:
    1.  Hooks into root routing context to manage session checks.
    2.  Injects an active `SupabaseAuthProvider` to share session status, user profiles, and login functions.

### Example B: Stripe Billing (`@system-ui/plugin-stripe`)
*   **Build-time Action**:
    1.  Installs Stripe client SDKs (`@stripe/stripe-js`) and Node Server utilities (`stripe`).
    2.  Injects layout template routes (e.g. `app/api/stripe/webhook/route.ts`).
    3.  Injects responsive Pricing Grid component templates.
*   **Runtime Action**:
    1.  Lazy loads Checkout overlay scripts to keep primary JS weight small.
    2.  Registers global modal actions (`useStripeCheckoutModal()`) to toggle Stripe Checkout flows.

---

## 5. Security & Isolation Considerations

Because build-time plugins have access to file injection and package installations, we enforce strict containment rules:

1.  **Mediated Node API Limits**: Build-time plugins are forbidden from spawning raw terminal commands (like `child_process.exec`). File reads, writes, and installs are strictly performed through functions in the `CliContext` sandbox arguments.
2.  **Explicit Consent Prompts**: Any plugin requesting to read/write directories outside of the paths defined in the config triggers a warning screen and pauses execution until a developer manually accepts the path request.
3.  **Code-Splitting & Dynamic Imports**: Third-party runtime bundles must utilize dynamic React imports. This guarantees that plugin scripts (like Stripe SDK loads) are only loaded on-demand, protecting initial page loading speeds and Core Web Vitals (LCP/INP).
