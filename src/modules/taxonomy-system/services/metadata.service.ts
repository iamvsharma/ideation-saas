import { MetadataRepository } from "../repository/metadata.repository";
import { TaxonomyMetadata } from "../domain/metadata.model";
import { validateMetadata } from "../domain/taxonomy.validation";
import { ServiceResponse } from "./tag.service";
import { TaxonomyConfig, DEFAULT_TAXONOMY_CONFIG } from "../config/config";

/**
 * Metadata Service Factory (Dependency Injection Pattern)
 * Manages post enrichment and SEO configuration lifecycle.
 * Decoupled from database engines and editor components.
 * 
 * @param repo - An implementation of MetadataRepository
 * @param config - Injected TaxonomyConfig settings
 */
export const createMetadataService = (
  repo: MetadataRepository,
  config: TaxonomyConfig = DEFAULT_TAXONOMY_CONFIG
) => {
  return {
    /**
     * Saves or updates enrichment and SEO metadata for a post.
     * Enforces character threshold validation rules.
     * 
     * @param postId - Unique identifier of the post or entity
     * @param metadata - The metadata payload to persist
     * @returns ServiceResponse signifying success or validation errors
     */
    async saveMetadata(
      postId: string,
      metadata: TaxonomyMetadata
    ): Promise<ServiceResponse<void>> {
      try {
        if (!postId) {
          return { success: false, error: "POST_ID_REQUIRED" };
        }

        // 1. Reusable Domain Validation (respect optional SEO toggle)
        if (config.enableSEO) {
          const validation = validateMetadata(metadata.seoTitle, metadata.seoDescription);
          if (!validation.success) {
            return { success: false, error: validation.error };
          }
        }

        // 2. Persist using injected repository port
        await repo.save(postId, metadata);
        return { success: true, data: undefined };
      } catch (err: any) {
        return { success: false, error: err.message || "METADATA_SAVE_FAILED" };
      }
    },

    /**
     * Retrieves metadata for a specific post.
     * Yields a safe default structure containing at least the authorId if no record exists.
     * 
     * @param postId - Unique identifier of the post or entity
     * @param defaultAuthorId - Fallback author ID to initialize defaults
     * @returns ServiceResponse containing found metadata or initialized defaults
     */
    async getMetadata(
      postId: string,
      defaultAuthorId: string = ""
    ): Promise<ServiceResponse<TaxonomyMetadata>> {
      try {
        if (!postId) {
          return { success: false, error: "POST_ID_REQUIRED" };
        }

        const found = await repo.findByPostId(postId);
        
        if (!found) {
          // Return an initialized default structure if not found
          const defaultMetadata: TaxonomyMetadata = {
            authorId: defaultAuthorId,
            seoTitle: "",
            seoDescription: "",
            canonicalUrl: "",
            featuredImage: "",
            thumbnail: ""
          };
          return { success: true, data: defaultMetadata };
        }

        return { success: true, data: found };
      } catch (err: any) {
        return { success: false, error: err.message || "METADATA_RETRIEVAL_FAILED" };
      }
    }
  };
};

export type MetadataService = ReturnType<typeof createMetadataService>;

/* ============================================================================
 * EXAMPLE USAGE
 * ============================================================================
 * 
 * import { createMetadataService } from "@taxonomy/services/metadata.service";
 * import { InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";
 * 
 * const metadataRepo = new InMemoryMetadataRepository();
 * const metadataService = createMetadataService(metadataRepo);
 * 
 * async function runDemo() {
 *   const saveResult = await metadataService.saveMetadata("post-123", {
 *     authorId: "user-456",
 *     seoTitle: "Elite Next.js Architectures", // Valid
 *     seoDescription: "A deep dive into clean architectures...", // Valid
 *     canonicalUrl: "https://myblog.com/elite-nextjs"
 *   });
 *   
 *   if (saveResult.success) {
 *     // Retrieve the newly created settings
 *     const getResult = await metadataService.getMetadata("post-123");
 *     if (getResult.success) {
 *       console.log("Featured Author ID:", getResult.data.authorId);
 *     }
 *   }
 * }
 * ============================================================================
 */
