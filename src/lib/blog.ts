import { db } from "@/db/drizzle";
import { BlogModule, DrizzleStorageAdapter } from "@/modules/blog";

/**
 * Global Blog Module Controller (Singleton)
 * 
 * This file centralizes the module initialization, ensuring that the 
 * Database Adapter and Configuration are consistent across the entire application.
 */

// 1. Initialize the Storage Adapter with the Drizzle DB instance
const adapter = new DrizzleStorageAdapter(db as any);

// 2. Initialize and export the Blog Module singleton
export const blog = BlogModule.init(adapter, {
  features: {
    enableAI: true,
  },
});
