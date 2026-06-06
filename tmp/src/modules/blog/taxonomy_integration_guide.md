# 🌐 Decoupled Taxonomy Integration Guide
This guide outlines the step-by-step architectural pattern for integrating the **Multi-Tenant Taxonomy Module** (`src/modules/taxonomy-system`) inside the **Zero-Touch Blog Engine** (`src/modules/blog`) without violating database-agnostic design principles.

---

## 🏗️ 1. Domain-Level Integration

Extend the core `BlogPost` type to include references to Category, Tag, and SEO Metadata entities. Since the modules are decoupled, import domain models directly from the public gateway interface:

```typescript
// src/modules/blog/types/post.types.ts
import { Category, Tag, TaxonomyMetadata } from "@/modules/taxonomy-system";

export interface BlogPost {
  id: string;
  tenantId: string;
  title: string;
  slug: string;
  content: string;
  status: "draft" | "published" | "archived";
  
  // 🔗 Taxonomy System References
  categoryId: string | null;       // Reference to Category entity
  tagIds: string[];                // Multi-tag associations (many-to-many)
  metadataId: string | null;       // Reference to TaxonomyMetadata record
  
  // ⚡ Visual Hydration Types (Optional for response formats)
  category?: Category;
  tags?: Tag[];
  metadata?: TaxonomyMetadata;

  createdAt: Date;
  updatedAt: Date;
}
```

---

## 💾 2. Storage / StorageAdapter Pattern

To preserve the decoupled nature of the Blog module, the storage adapter (`IBlogStorageAdapter`) handles standard post actions, while the host application database schema (e.g. Drizzle tables) maintains foreign key relations.

### A. Extending DB Adapters (Drizzle Example)
Configure relational tables to link post records to category/tag tables inside the host app:

```typescript
// src/db/schema.ts
import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core";
import { categories, tags, taxonomyMetadata } from "@/modules/taxonomy-system/db/schema";

export const posts = pgTable("posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  tenantId: varchar("tenant_id", { length: 50 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull(),
  content: text("content").notNull(),
  
  // Relations
  categoryId: uuid("category_id").references(() => categories.id),
  metadataId: uuid("metadata_id").references(() => taxonomyMetadata.id),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Many-To-Many Join Table
export const postsToTags = pgTable("posts_to_tags", {
  postId: uuid("post_id").references(() => posts.id, { onDelete: "cascade" }),
  tagId: uuid("tag_id").references(() => tags.id, { onDelete: "cascade" }),
});
```

### B. Decoupled Interface Mapping
Define lookup methods on your storage adapter to retrieve hydrated tags/categories dynamically during post-fetching actions:

```typescript
// src/modules/blog/services/blog.service.ts
export interface IBlogStorageAdapter {
  createPost(post: CreatePostInput): Promise<BlogPost>;
  updatePost(id: string, post: UpdatePostInput): Promise<BlogPost>;
  getPostWithTaxonomy(id: string): Promise<BlogPost>;
}
```

---

## 🎨 3. Editorial UI & Interactive Forms

Import visual selectors into the **Notion-style Editorial Sidebar** (`blog/components/EditorSidebar.tsx`) to let authors update tags, categories, and canonical URLs on the fly:

```tsx
// src/modules/blog/components/EditorSidebar.tsx
import React from "react";
import { TagSelector, ZodI18nAdapter, taxonomyMetadataSchema } from "@/modules/taxonomy-system";
import { useTranslations } from "next-intl";

interface EditorSidebarProps {
  post: BlogPost;
  availableTags: Tag[];
  onUpdatePost: (updates: Partial<BlogPost>) => void;
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({
  post,
  availableTags,
  onUpdatePost
}) => {
  const t = useTranslations();

  // Find tags associated with this specific post
  const selectedTags = availableTags.filter(tag => post.tagIds.includes(tag.id));

  // Localized i18n translator mapping function
  const translator = (key: string, fallback: string) => t(key) || fallback;

  return (
    <div className="flex flex-col gap-6 p-4 bg-zinc-950 border-l border-zinc-900 w-80">
      
      {/* 🏷️ Tag Section */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-zinc-400">SEO Optimized Tags</label>
        <TagSelector
          tags={availableTags}
          selectedTags={selectedTags}
          translator={translator}
          maxLimit={6}
          onSearch={(query) => console.log("Filtering: ", query)}
          onSelect={(tag) => onUpdatePost({ tagIds: [...post.tagIds, tag.id] })}
          onRemove={(tagId) => onUpdatePost({ tagIds: post.tagIds.filter(id => id !== tagId) })}
          onCreate={(name) => console.log("Create Tag Request: ", name)}
        />
      </div>

      {/* 🌐 Metadata Configuration Form */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold text-zinc-400 font-sans">SEO Meta-Tags & Indexing</label>
        
        <input
          type="text"
          placeholder="Canonical URL..."
          className="p-2 text-xs bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-200"
          value={post.metadata?.canonicalUrl || ""}
          onChange={(e) => {
            const val = e.target.value;
            // Validate client-side immediately
            const validation = ZodI18nAdapter.safeParseWithLocale(
              taxonomyMetadataSchema,
              { canonicalUrl: val },
              translator
            );
            
            if (validation.success) {
              onUpdatePost({ metadata: { ...post.metadata, canonicalUrl: val } });
            }
          }}
        />
      </div>
    </div>
  );
};
```

---

## ⚡ 4. Client-Side i18n Parsing Advantages

By executing validations against `ZodI18nAdapter`, visual forms are shielded from anomalous input states (e.g. script-injection URLs, color picker clears, tag size overflows) and auto-generates localized feedback instantly in **French, Spanish, German, or English** depending on the active locale.

---

## 🔌 5. Pluggable Bootstrap & Middleware Pattern

**YES, you can absolutely use the pluggable taxonomy system inside the blog module using this exact orchestration pattern.** 

Integrating the pluggable system allows you to build **Middleware Decorators** (e.g. `TaxonomyPlugin`) that intercept taxonomy actions (like adding a tag or editing a category depth) and automatically trigger cache-revalidation, search-index rebuilds, or audit-logging events inside the blog engine.

### Complete pluggable Bootstrapping Orchestration

Here is the exact production-grade setup to bootstrap both systems and link them via custom plugins:

```typescript
// src/lib/blog-taxonomy.ts
import { initTaxonomy, TaxonomyPlugin, createLoggerAdapter } from "@/modules/taxonomy-system";
import { InMemoryTagRepository, InMemoryCategoryRepository, InMemoryMetadataRepository } from "@/modules/taxonomy-system";
import { BlogModule, DrizzleStorageAdapter } from "@/modules/blog";
import { db } from "@/db";
import pino from "pino";

const pinoLogger = pino();

// 1. Create a custom Plugin to coordinate Blog revalidations on Taxonomy changes
const blogSyncPlugin: TaxonomyPlugin = {
  name: "BlogSyncPlugin",
  onInitialize: (services) => {
    pinoLogger.info("Taxonomy Core successfully attached to the Blog context.");
  },
  extendServices: (services) => {
    const originalCreateTag = services.tagService.createTag;
    
    // Intercept tag creation to audit and clear Next.js static page caches dynamically
    services.tagService.createTag = async (input) => {
      const createdTag = await originalCreateTag(input);
      
      pinoLogger.info(
        { tagId: createdTag.id, tagName: createdTag.name },
        "[Taxonomy Middleware]: Registered new tag, triggering Blog cache revalidation..."
      );

      // Example: Trigger Next.js on-demand page revalidation
      // fetch(`/api/revalidate?tag=${createdTag.slug}`);

      return createdTag;
    };
    
    return services;
  }
};

// 2. Instantiate Database Repositories
const tagRepository = new InMemoryTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();

// 3. Bootstrap Pluggable Taxonomy safely with Pino integration and Telemetry hooks
export const taxonomy = initTaxonomy({
  config: {
    maxTags: 12,
    allowCreate: true
  },
  repositories: {
    tagRepository,
    categoryRepository,
    metadataRepository
  },
  plugins: [blogSyncPlugin],
  logger: createLoggerAdapter(pinoLogger),
  pluginLoadBudgetMs: 150, // Performance alerts budget
  onBudgetExceeded: (pluginName, durationMs, budgetMs) => {
    pinoLogger.warn({ pluginName, durationMs, budgetMs }, "Plugin exceeded startup execution budget threshold!");
  },
  onTelemetryReport: (performanceMap, totalBootTimeMs) => {
    pinoLogger.info({ performanceMap, totalBootTimeMs }, "Startup metrics dispatched standardly.");
  }
});

// 4. Initialize Decoupled Blog Module, Injecting the Bootstrapped Taxonomy Services
const blogAdapter = new DrizzleStorageAdapter(db);

export const blog = BlogModule.init(blogAdapter, {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  features: {
    enableAI: true,
    enableAnalytics: true
  },
  // Decoupled Injection: Pass fully bootstrapped taxonomy services to the Blog module!
  taxonomy: taxonomy.services
});
```

