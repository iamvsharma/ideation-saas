# 🚀 Standalone Taxonomy & Tags Integration Guide
This guide outlines the definitive patterns to bootstrap, initialize, and utilize the **Multi-Tenant Taxonomy Module** (`src/modules/taxonomy-system`) completely independently inside your Next.js SaaS host application—**entirely detached and decoupled from the Blog Module**.

Use this architecture for categorizing and tagging workspace assets, user portfolios, product items, team workspaces, or multi-tenant configuration elements on dashboard visual forms.

---

## ⚡ 0. Automated Installer Setup (Highly Recommended)

We have created an interactive **Bootstrap Setup CLI Installer script** that automates the entire standalone setup (configuring TypeScript paths, generating Drizzle/Prisma database adapters, scaffolding REST routes, and creating the bootstrapping singleton).

To set up everything automatically in your consumer application in one click, run:
```bash
node src/modules/taxonomy-system/scripts/setup.js
```

---

## 🏗️ 1. Manual Master Bootstrapping (Dependency Injection)

If you prefer to configure the elements manually, initialize the core taxonomy subsystem in a centralized, app-wide singleton library:

```typescript
// src/lib/taxonomy.ts
import { 
  initTaxonomy, 
  InMemoryTagRepository, 
  InMemoryCategoryRepository, 
  InMemoryMetadataRepository 
} from "@/modules/taxonomy-system";

// 1. Instantiate Concrete Adapters (Swap with Drizzle/Prisma adapters in production)
const tagRepository = new InMemoryTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();

// 2. Bootstrap the Standalone Pluggable Engine
// (Defaults to standard environment console logging if logger is omitted)
export const taxonomy = initTaxonomy({
  config: {
    maxTags: 20,              // Max tags per asset
    maxCategoryDepth: 5,      // Max category nesting depth
    allowCreate: true
  },
  repositories: {
    tagRepository,
    categoryRepository,
    metadataRepository
  },
  pluginLoadBudgetMs: 100, // cold-start audit alerts
  
  // Bridge with OpenTelemetry, Datadog, or simple monitoring
  onTelemetryReport: (performanceMap, totalBootTimeMs) => {
    console.log(`[Taxonomy Telemetry]: Startup complete in ${totalBootTimeMs}ms`);
  }
});

// Export services directly for clean host imports
export const { tagService, categoryService, metadataService } = taxonomy.services;
```

---

## ⚡ 2. Standalone Next.js API Routes (App Router)

Expose clean, standalone REST endpoints to power your frontend dashboards.

### A. Tags CRUD Endpoint (`app/api/taxonomy/tags/route.ts`)
```typescript
// src/app/api/taxonomy/tags/route.ts
import { NextResponse } from "next/server";
import { tagService } from "@/lib/taxonomy";

// GET: Search or list all tags
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "";
  
  const response = await tagService.searchTags(query);
  if (!response.success) {
    return NextResponse.json({ error: response.error }, { status: 400 });
  }
  return NextResponse.json(response.data);
}

// POST: Create a new tag standalone
export async function POST(request: Request) {
  try {
    const { name } = await request.json();
    const response = await tagService.createTag(name);
    
    if (!response.success) {
      return NextResponse.json({ error: response.error }, { status: 400 });
    }
    return NextResponse.json(response.data, { status: 201 });
  } catch {
    return NextResponse.json({ error: "INVALID_JSON_PAYLOAD" }, { status: 400 });
  }
}
```

---

## 🎨 3. Dashboard Visual Form Integration

Bind the interactive presentation components directly to your custom forms. This is perfect for tagging multi-tenant workspaces, managing catalog products, or configuring team permissions.

```tsx
// src/components/dashboard/ProductTagForm.tsx
"use client";

import React, { useState, useEffect } from "react";
import { TagSelector, Tag, ZodI18nAdapter, createTagSchema } from "@/modules/taxonomy-system";

export const ProductTagForm = () => {
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);

  // 1. Fetch available tags from the standalone API
  useEffect(() => {
    const fetchTags = async () => {
      setLoading(true);
      const res = await fetch("/api/taxonomy/tags");
      if (res.ok) {
        const data = await res.json();
        setAvailableTags(data);
      }
      setLoading(false);
    };
    fetchTags();
  }, []);

  // 2. Handle adding a tag association
  const handleSelectTag = (tag: Tag) => {
    setSelectedTags(prev => [...prev, tag]);
  };

  // 3. Handle removing a tag association
  const handleRemoveTag = (tagId: string) => {
    setSelectedTags(prev => prev.filter(t => t.id !== tagId));
  };

  // 4. Handle standalone Tag creation
  const handleCreateTag = async (tagName: string) => {
    const res = await fetch("/api/taxonomy/tags", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: tagName })
    });
    
    if (res.ok) {
      const newTag: Tag = await res.json();
      setAvailableTags(prev => [...prev, newTag]);
      setSelectedTags(prev => [...prev, newTag]);
    }
  };

  return (
    <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl max-w-md">
      <h3 className="text-sm font-semibold text-zinc-100 mb-2">Workspace Tags</h3>
      <p className="text-xs text-zinc-400 mb-4">Select or create tags to organize your items.</p>
      
      <TagSelector
        tags={availableTags}
        selectedTags={selectedTags}
        loading={loading}
        maxLimit={8}
        onSearch={async (query) => {
          const res = await fetch(`/api/taxonomy/tags?q=${encodeURIComponent(query)}`);
          if (res.ok) {
            const data = await res.json();
            setAvailableTags(data);
          }
        }}
        onSelect={handleSelectTag}
        onRemove={handleRemoveTag}
        onCreate={handleCreateTag}
      />
    </div>
  );
};
```

---

## ⚡ 4. Client-Side i18n Translation Setup

Ensure visual form validations dynamically match localized browser locales on client-side visual asset forms (French, English, German, etc.) by supplying a locale translation function to the selector:

```tsx
import { useTranslations } from "next-intl";

export const LocalizedTagManager = () => {
  const t = useTranslations("validation");

  // Format error messages dynamically inside visual dashboards
  const translator = (key: string, fallback: string) => t(key) || fallback;

  return (
    <TagSelector
      tags={tags}
      selectedTags={selectedTags}
      translator={translator} // Binds dynamic localization maps directly!
      onSearch={handleSearch}
      onSelect={handleSelect}
      onRemove={handleRemove}
      onCreate={handleCreate}
    />
  );
};
```

---

## 🗄️ 5. Standalone Database Adapters (Drizzle & Prisma)

Since the Multi-Tenant Taxonomy system is database-agnostic, you connect it to your database by writing a concrete adapter that implements the `TagRepository`, `CategoryRepository`, and `MetadataRepository` interfaces.

Here are the complete production-grade blueprints for **Drizzle ORM** and **Prisma ORM**.

### 🌟 Option A: Drizzle ORM Adapter Setup

#### 1. Define the Database Schema
Define standalone dedicated tables for tags and categories in your database schema files:

```typescript
// src/db/schema/taxonomy.schema.ts
import { pgTable, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core';

export const taxonomyTagsTable = pgTable('taxonomy_tags', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  usageCount: integer('usage_count').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull()
});
```

#### 2. Implement the Drizzle Repository Adapter
Create a database-backed class implementing the standard repository contract:

```typescript
// src/lib/taxonomy/drizzle-tag.repository.ts
import { db } from '@/db';
import { eq, like, or, sql } from 'drizzle-orm';
import { taxonomyTagsTable } from '@/db/schema/taxonomy.schema';
import { TagRepository } from '@taxonomy/repository/tag.repository';
import { Tag } from '@taxonomy/domain/tag.model';

export class DrizzleTagRepository implements TagRepository {
  async create(tag: Tag): Promise<Tag> {
    const [inserted] = await db.insert(taxonomyTagsTable).values({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      usageCount: tag.usageCount,
      createdAt: tag.createdAt,
      updatedAt: tag.createdAt
    }).returning();
    
    return {
      id: inserted.id,
      name: inserted.name,
      slug: inserted.slug,
      usageCount: inserted.usageCount,
      createdAt: inserted.createdAt
    };
  }

  async findAll(): Promise<Tag[]> {
    return db.select().from(taxonomyTagsTable);
  }

  async findById(id: string): Promise<Tag | null> {
    const [tag] = await db.select().from(taxonomyTagsTable)
      .where(eq(taxonomyTagsTable.id, id))
      .limit(1);
    return tag || null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    const [tag] = await db.select().from(taxonomyTagsTable)
      .where(eq(taxonomyTagsTable.slug, slug))
      .limit(1);
    return tag || null;
  }

  async search(query: string): Promise<Tag[]> {
    return db.select().from(taxonomyTagsTable)
      .where(
        or(
          like(taxonomyTagsTable.name, `%${query}%`),
          like(taxonomyTagsTable.slug, `%${query}%`)
        )
      );
  }

  async updateUsage(tagId: string): Promise<void> {
    await db.update(taxonomyTagsTable)
      .set({
        usageCount: sql`${taxonomyTagsTable.usageCount} + 1`,
        updatedAt: new Date()
      })
      .where(eq(taxonomyTagsTable.id, tagId));
  }
}
```

---

### ◭ Option B: Prisma ORM Adapter Setup

#### 1. Define the Prisma Schema
Add model schemas to your standalone `schema.prisma` file:

```prisma
// prisma/schema.prisma

model Tag {
  id         String   @id @default(uuid())
  name       String
  slug       String   @unique
  usageCount Int      @default(0) @map("usage_count")
  createdAt  DateTime @default(now()) @map("created_at")
  updatedAt  DateTime @updatedAt @map("updated_at")

  @@map("taxonomy_tags")
}
```

#### 2. Implement the Prisma Repository Adapter
Create a type-safe class implementing the standard repository contract:

```typescript
// src/lib/taxonomy/prisma-tag.repository.ts
import { PrismaClient } from '@prisma/client';
import { TagRepository } from '@taxonomy/repository/tag.repository';
import { Tag } from '@taxonomy/domain/tag.model';

const prisma = new PrismaClient();

export class PrismaTagRepository implements TagRepository {
  async create(tag: Tag): Promise<Tag> {
    const created = await prisma.tag.create({
      data: {
        id: tag.id,
        name: tag.name,
        slug: tag.slug,
        usageCount: tag.usageCount,
        createdAt: tag.createdAt
      }
    });
    
    return {
      id: created.id,
      name: created.name,
      slug: created.slug,
      usageCount: created.usageCount,
      createdAt: created.createdAt
    };
  }

  async findAll(): Promise<Tag[]> {
    return prisma.tag.findMany();
  }

  async findById(id: string): Promise<Tag | null> {
    return prisma.tag.findUnique({
      where: { id }
    });
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    return prisma.tag.findUnique({
      where: { slug }
    });
  }

  async search(query: string): Promise<Tag[]> {
    return prisma.tag.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { slug: { contains: query, mode: 'insensitive' } }
        ]
      }
    });
  }

  async updateUsage(tagId: string): Promise<void> {
    await prisma.tag.update({
      where: { id: tagId },
      data: {
        usageCount: { increment: 1 }
      }
    });
  }
}
```

---

## 📖 Summary of Advantages

- **100% Zero-Coupling:** The Taxonomy module operates completely independently. You are free to edit, refactor, or delete the Blog Module without affecting your core categorization assets.
- **Unified Schema Design:** Zod validation structures (`createTagSchema`, `categorySchema`, `taxonomyMetadataSchema`) automatically enforce structural integrity across both host REST routers and visual client components.
- **Tree-Shaking Efficiency:** Compiling in isolation guarantees that only the requested services and widgets are bundle-loaded, optimizing SaaS page loading speeds.
