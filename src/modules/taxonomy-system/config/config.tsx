import { z } from "zod";
import { TagRepository } from "../repository/tag.repository";
import { CategoryRepository } from "../repository/category.repository";
import { MetadataRepository } from "../repository/metadata.repository";

/**
 * Strong typing for taxonomy behavior customization.
 */
export interface TaxonomyConfig {
  /** Maximum number of tags allowed per content item (prevent SEO dilutions) */
  maxTags: number;
  /** Toggle if users can dynamically create brand new tags/categories */
  allowCreate: boolean;
  /** Maximum nesting level supported for parent-child navigation (recommended: 3) */
  maxCategoryDepth: number;
  /** Optional: Enable AI-powered auto-categorization and suggestion systems */
  enableAI?: boolean;
  /** Optional: Enable SEO real-time indexability character validation feedback */
  enableSEO?: boolean;
}

/**
 * Safe, centralized standard defaults.
 */
export const DEFAULT_TAXONOMY_CONFIG: TaxonomyConfig = {
  maxTags: 6,
  allowCreate: true,
  maxCategoryDepth: 3,
  enableAI: false,
  enableSEO: true
};

/**
 * Runtime schema definition using Zod.
 * Validates dynamic settings configurations from plugins or dynamic JSON overrides.
 */
export const TaxonomyConfigSchema = z.object({
  maxTags: z.number().min(1, "maxTags must be at least 1").max(20, "maxTags cannot exceed 20"),
  allowCreate: z.boolean(),
  maxCategoryDepth: z.number().min(1, "maxCategoryDepth must be at least 1").max(5, "maxCategoryDepth cannot exceed 5"),
  enableAI: z.boolean().optional(),
  enableSEO: z.boolean().optional()
});

/**
 * Runtime interface schema definition using Zod.
 * Asserts that the injected database repository ports implement all active API signatures.
 */
export const TaxonomyRepositoriesSchema = z.object({
  tags: z.object({
    create: z.function(),
    findAll: z.function(),
    findById: z.function(),
    findBySlug: z.function(),
    search: z.function(),
    updateUsage: z.function()
  }),
  categories: z.object({
    create: z.function(),
    findAll: z.function(),
    findById: z.function(),
    findBySlug: z.function()
  }),
  metadata: z.object({
    save: z.function(),
    findByPostId: z.function()
  })
});
