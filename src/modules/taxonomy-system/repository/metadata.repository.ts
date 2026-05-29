import { TaxonomyMetadata } from "@taxonomy/domain/metadata.model";

/**
 * Repository interface for entity-level metadata access.
 * Abstracts the storage of framing, visual, and SEO metadata.
 * 
 * Extensibility Note:
 * This interface is designed to associate metadata with a specific post 
 * or entity ID, enabling the module to store taxonomy info outside 
 * of the core post table if needed (e.g. in a separate NoSQL document 
 * or a dedicated metadata table).
 */
export interface MetadataRepository {
  /**
   * Saves or upserts metadata for a given post or entity ID.
   */
  save(postId: string, metadata: TaxonomyMetadata): Promise<void>;
  
  /**
   * Retrieves metadata associated with a specific post or entity ID.
   */
  findByPostId(postId: string): Promise<TaxonomyMetadata | null>;
}
