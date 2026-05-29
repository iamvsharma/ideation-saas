/**
 * Taxonomy System: Public API Gateway
 * This is the ONLY entry point for external consumers.
 * Internal architecture is encapsulated to ensure future-proof npm extraction.
 * 
 * Performance & Tree-Shaking Guard:
 * Uses explicit named exports rather than wildcard exports to maximize compiler 
 * static analysis efficiency, prevent name collision risks, and ensure elite
 * tree-shaking performance in production Next.js builds.
 */

// 1. Interactive UI Layer (Controlled Presentation Components)
export { TagSelector } from "./components/TagSelector";
export type { TagSelectorProps } from "./components/TagSelector";

export { CategoryTree } from "./components/CategoryTree";
export type { CategoryTreeProps } from "./components/CategoryTree";

export { ImageUploader } from "./components/ImageUploader";
export type { ImageUploaderProps } from "./components/ImageUploader";

// 2. State & Lifecycle Layer (React Hooks)
export { useTags } from "./hooks/use-tags";
export { useCategories } from "./hooks/use-categories";
export { useMetadata } from "./hooks/use-metadata";

// 3. Orchestration Layer (Domain Services & Factories)
export { createTagService } from "./services/tag.service";
export type { TagService } from "./services/tag.service";

export { createCategoryService } from "./services/category.service";
export type { CategoryService } from "./services/category.service";

export { createMetadataService } from "./services/metadata.service";
export type { MetadataService } from "./services/metadata.service";

// 4. Module Configuration & Central Bootstrapper
export { DEFAULT_TAXONOMY_CONFIG } from "./config/config";
export { TaxonomyProvider, useTaxonomyConfig } from "./config/provider";
export type { TaxonomyConfig } from "./config/config";

export { initTaxonomy, createLoggerAdapter, TaxonomyInitError } from "./init";
export type { 
  InitTaxonomyParams, 
  TaxonomyPlugin, 
  TaxonomyLogger, 
  ExternalLoggerCompatible,
  TaxonomyRepositories, 
  InitializedTaxonomy 
} from "./init";

// 5. Repository Ports & In-Memory Infrastructure Adapters
export type { TagRepository } from "./repository/tag.repository";
export type { CategoryRepository } from "./repository/category.repository";
export type { MetadataRepository } from "./repository/metadata.repository";

export { 
  InMemoryTagRepository, 
  InMemoryCategoryRepository, 
  InMemoryMetadataRepository 
} from "./repository/in-memory.repository";

// 6. Core Domain Models & Structs
export { 
  tagSchema,
  createTagSchema,
  updateTagSchema,
  getTagSchema,
  deleteTagSchema,
  createTagErrorMap
} from "./domain/tag.model";
export type { 
  Tag,
  CreateTagInput,
  UpdateTagInput,
  GetTagInput,
  DeleteTagInput,
  TagSchemaTranslator
} from "./domain/tag.model";
export { 
  categorySchema, 
  createCategorySchema, 
  updateCategorySchema, 
  seoMetadataSchema,
  createCategoryErrorMap
} from "./domain/category.model";
export type { 
  Category, 
  CreateCategoryInput, 
  UpdateCategoryInput, 
  SeoMetadata,
  SchemaTranslator
} from "./domain/category.model";
export { 
  taxonomyMetadataSchema, 
  createMetadataErrorMap,
  createTaxonomyMetadataSchema,
  updateTaxonomyMetadataSchema,
  getTaxonomyMetadataSchema,
  deleteTaxonomyMetadataSchema
} from "./domain/metadata.model";
export type { 
  TaxonomyMetadata, 
  MetadataSchemaTranslator,
  CreateTaxonomyMetadataInput,
  UpdateTaxonomyMetadataInput,
  GetTaxonomyMetadataInput,
  DeleteTaxonomyMetadataInput
} from "./domain/metadata.model";
export type { CategoryNode } from "./utils/tree.formatter";
export type { ValidationResult } from "./domain/taxonomy.validation";

// 7. Taxonomy Compilation & Filtering Utilities
export { buildCategoryTree, filterCategoryTree } from "./utils/tree.formatter";
export type { BuildCategoryTreeOptions, FilterCategoryTreeOptions } from "./utils/tree.formatter";
export { ZodI18nAdapter } from "./utils/i18n-adapter";
export { slugify, createSlugifier } from "./utils/slugify";
export type { SlugifyOptions } from "./utils/slugify";


