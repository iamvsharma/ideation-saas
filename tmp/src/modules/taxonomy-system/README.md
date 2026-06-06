# 🔌 Pluggable Taxonomy System: Architectural Guide

This document outlines the design architecture, dynamic configuration, plugin systems, and initialization lifecycle flow for the modular, decoupled `taxonomy-system` module.

---

## 🏛️ Clean Architecture Flow

The taxonomy system operates under strict **Clean/Hexagonal Architecture** constraints. Dependency inversion is applied across all layers, ensuring the core package is completely database-agnostic, easily testable, and ready to be packaged as an independent npm module.

```mermaid
graph TD
    A["1. Config Layer (TaxonomyConfig)"] -->|Defines limits/toggles| B["2. Init Bootstrapper (initTaxonomy)"]
    R["Repositories (Injectable Ports)"] -->|Injects concrete engines| B
    B -->|Resolves core closures| C["3. Pure Services (Tag/Category/Metadata)"]
    C -->|Orchestrates state| D["4. State Hooks (useTags/useCategories/useMetadata)"]
    D -->|Feeds state/methods| E["5. UI Components (TagSelector/CategoryTree/ImageUploader)"]
```

### 💎 Architectural Layers Breakdown:
1.  **Config Layer**: Center for all behavior settings (`maxTags`, `maxCategoryDepth`, `allowCreate`, etc.).
2.  **Init Bootstrapper**: Single entry point (`initTaxonomy`) that marries configurations, repository adapters, and extensible decorator plugins.
3.  **Pure Services**: Orchestrates core business policies and validations without database or framework couplings.
4.  **State Hooks**: React-specific lifecycle adapters. Converts services into active state shapes (`loading`, `error`, `data`).
5.  **UI Components**: Purely controlled presentational views that communicate strictly through props. No inline service hooks or API triggers!

---

## ⚙️ Centralized & Extensible Configuration System
Centralized settings let the parent application customize limits and toggle features without editing core files. 

*   **Config Contract** ([config.ts](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/src/modules/taxonomy-system/config/config.ts)):
    ```typescript
    export interface TaxonomyConfig {
      maxTags: number;          // Max tags per item (Optimal for SEO)
      allowCreate: boolean;      // Toggle new additions permissions
      maxCategoryDepth: number; // Max nesting folder depth (default: 3)
      enableAI?: boolean;        // Optional AI categorization toggle
      enableSEO?: boolean;       // Optional SEO constraint checking toggle
    }
    ```

Consumers merge custom partial overrides on boot, and the provider context exposes the resolved configuration safely down to services and hooks.

---

## 🔌 Bootstrapping Initializer (`initTaxonomy`)
The bootstrapper ([init.ts](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/src/modules/taxonomy-system/init.ts)) serves as the main registry entry point. It accepts repositories and settings, instantiates the services, and applies custom interceptor plugins:

```typescript
export interface TaxonomyPlugin {
  name: string;
  onInitialize?: (services: TaxonomyServices, config: TaxonomyConfig) => void;
  extendServices?: (services: TaxonomyServices, config: TaxonomyConfig) => TaxonomyServices;
}

export const initTaxonomy = ({ config, repositories, plugins }: InitTaxonomyParams): InitializedTaxonomy;
```

---

## 🚀 Complete Bootstrap & Integration Example

This example demonstrates how a parent Next.js or CMS application bootstraps the taxonomy system on startup, attaches custom logger plugins, and exposes it through React context:

```typescript
import { initTaxonomy, TaxonomyPlugin, TaxonomyProvider } from "@taxonomy/index";
import { InMemoryTagRepository, InMemoryCategoryRepository, InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";

// 1. Instantiate concrete repository database ports
const repositories = {
  tagRepository: new InMemoryTagRepository(),
  categoryRepository: new InMemoryCategoryRepository(),
  metadataRepository: new InMemoryMetadataRepository()
};

// 2. Custom Plugin: Interceptor/Logger Middleware (Decorator Pattern)
const loggingPlugin: TaxonomyPlugin = {
  name: "ActionAuditor",
  extendServices: (services) => {
    const originalCreate = services.tagService.createTag;
    
    // Wrap tag creation with audit log middleware
    services.tagService.createTag = async (name) => {
      console.log(`[AuditLog]: Request to create tag: "${name}"`);
      return originalCreate(name);
    };
    
    return services;
  }
};

// 3. Initialize Pluggable Module
const taxonomy = initTaxonomy({
  config: {
    maxTags: 6,
    allowCreate: true,
    enableSEO: true
  },
  repositories,
  plugins: [loggingPlugin]
});

// 4. Expose dynamically to UI components via provider context
export const AppWorkspace = ({ children }: { children: React.ReactNode }) => (
  <TaxonomyProvider 
    repositories={{
      tags: repositories.tagRepository,
      categories: repositories.categoryRepository,
      metadata: repositories.metadataRepository
    }} 
    config={taxonomy.config}
  >
    {children}
  </TaxonomyProvider>
);
```

---

## 💎 Architectural Benefits Matrix

| Benefit | How It Is Achieved | Why It Matters for Scale |
| :--- | :--- | :--- |
| **Easy Storage Swap-ability** | Services talk strictly to abstract repository ports. Switching SQLite to Postgres or S3 to Cloudinary requires zero changes to core package UI/Services. | Prevents vendor/infrastructure lock-in. |
| **100% Controlled UI** | Tag and Category selectors accept all values and action handlers via props. No inline service hooks or API triggers. | Maximizes component reuse across multi-tenant CMS platforms. |
| **Decorator Extensibility** | The plugin `extendServices` pipeline implements the Decorator Pattern to intercept and wrap service methods. | Enables painless addition of AI categorization, auditing, and analytics without modifying core code. |
| **Predictable Serverless Execution** | Rejecting global singletons and mutable states in favor of clean DI instantiations during boot cycles. | Guarantees error-free execution in serverless architectures like Next.js edge runtimes. |
