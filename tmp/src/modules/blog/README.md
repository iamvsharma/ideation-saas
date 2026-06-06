# 🖋️ Zero-Touch Blog Engine (v1.0.0)

A framework-agnostic, database-decoupled, and SEO-first blog engine designed for rapid integration into Next.js SaaS ecosystems. 

---

## 📖 Table of Contents
1. [Core Philosophy](#-core-philosophy)
2. [Quick Start](#-quick-start)
3. [Architecture & Injection](#-architecture--injection)
4. [Storage Adapters](#-storage-adapters)
5. [API Factory Layer](#-api-factory-layer)
6. [Component Library](#-component-library)
7. [SEO & Social Engine](#-seo--social-engine)
8. [Advanced Customization](#-advanced-customization)

---

## 🧠 Core Philosophy
The Zero-Touch Blog Engine is built on the principle of **Dependency Inversion**. Unlike traditional blog modules that are "bolted" to your database, this engine is "injected" with storage capabilities. This allows you to swap Drizzle for Prisma, MongoDB, or an external API without changing a single line of business logic.

---

## 🚀 Quick Start

### 1. File Structure
Move the `@/modules/blog` folder into your project's source directory.

### 2. Primary Initialization
Initialize the module in a centralized location (e.g., `src/lib/blog.ts`):

```typescript
import { db } from "@/db";
import { BlogModule, DrizzleStorageAdapter } from "@/modules/blog";

// 1. Create the storage adapter
const adapter = new DrizzleStorageAdapter(db);

// 2. Initialize the global controller
export const blog = BlogModule.init(adapter, {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  aiEnabled: true
});
