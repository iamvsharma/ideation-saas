import { TagRepository } from "../repository/tag.repository";
import { Tag } from "../domain/tag.model";
import { generateSlug } from "../domain/taxonomy.validation";
import { TaxonomyConfig, DEFAULT_TAXONOMY_CONFIG } from "../config/config";

/**
 * Standardized Service Response Shape
 */
export type ServiceResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Tag Service Factory (Dependency Injection Pattern)
 * Encapsulates the core business orchestration and domain validation rules.
 * Does not import any specific database adapter, making it 100% database-agnostic.
 * 
 * @param repo - An implementation of TagRepository
 * @param config - Injected TaxonomyConfig settings
 */
export const createTagService = (
  repo: TagRepository,
  config: TaxonomyConfig = DEFAULT_TAXONOMY_CONFIG
) => {
  return {
    /**
     * Idempotent Tag Creation.
     * Applies validation, slug generation, and duplicate checks.
     * 
     * @param name - The raw display name of the tag.
     * @returns ServiceResponse containing either the persisted Tag or a validation error.
     */
    async createTag(name: string): Promise<ServiceResponse<Tag>> {
      try {
        if (!config.allowCreate) {
          return { success: false, error: "TAG_CREATION_DISABLED" };
        }

        const trimmedName = name.trim();
        if (!trimmedName) {
          return { success: false, error: "TAG_NAME_REQUIRED" };
        }

        // 1. Domain Validation: Generate SEO-safe slug
        const slug = generateSlug(trimmedName);
        if (!slug) {
          return { success: false, error: "INVALID_TAG_NAME" };
        }

        // 2. Duplicate Prevention: Check if tag already exists by slug
        const existingTag = await repo.findBySlug(slug);
        if (existingTag) {
          return { success: true, data: existingTag };
        }

        // 3. Create Tag with domain defaults
        const newTag: Tag = {
          id: crypto.randomUUID(),
          name: trimmedName,
          slug,
          usageCount: 0,
          createdAt: new Date(),
        };

        const savedTag = await repo.create(newTag);
        return { success: true, data: savedTag };
      } catch (err: any) {
        return { success: false, error: err.message || "TAG_CREATION_FAILED" };
      }
    },

    /**
     * Gracesfully searches for tags.
     * Handles empty query terms by listing all existing tags.
     * 
     * @param query - The search query term.
     * @returns ServiceResponse containing an array of matching tags.
     */
    async searchTags(query: string): Promise<ServiceResponse<Tag[]>> {
      try {
        const cleanQuery = query.trim();
        
        if (!cleanQuery) {
          const allTags = await repo.findAll();
          return { success: true, data: allTags };
        }

        const matches = await repo.search(cleanQuery);
        return { success: true, data: matches };
      } catch (err: any) {
        return { success: false, error: err.message || "TAG_SEARCH_FAILED" };
      }
    },

    /**
     * Increments the analytics usage count of a tag.
     * 
     * @param tagId - Unique identifier of the tag.
     * @returns ServiceResponse indicating success or database error.
     */
    async incrementTagUsage(tagId: string): Promise<ServiceResponse<void>> {
      try {
        if (!tagId) {
          return { success: false, error: "TAG_ID_REQUIRED" };
        }

        await repo.updateUsage(tagId);
        return { success: true, data: undefined };
      } catch (err: any) {
        return { success: false, error: err.message || "TAG_USAGE_INCREMENT_FAILED" };
      }
    }
  };
};

export type TagService = ReturnType<typeof createTagService>;

/* ============================================================================
 * EXAMPLE USAGE
 * ============================================================================
 * 
 * import { createTagService } from "@taxonomy/services/tag.service";
 * import { InMemoryTagRepository } from "@taxonomy/repository/in-memory.repository";
 * 
 * // 1. Instantiate the mock or real database repository
 * const tagRepository = new InMemoryTagRepository();
 * 
 * // 2. Inject repository into the service factory
 * const tagService = createTagService(tagRepository);
 * 
 * // 3. Invoke service methods with standardized response handling
 * async function runDemo() {
 *   const result = await tagService.createTag("Next.js 15");
 *   
 *   if (result.success) {
 *     console.log("Successfully created or retrieved tag:", result.data.slug);
 *     // Output: "Successfully created or retrieved tag: nextjs-15"
 *   } else {
 *     console.error("Failed to create tag:", result.error);
 *   }
 * }
 * ============================================================================
 */
