import { Tag } from "@taxonomy/domain/tag.model";

/**
 * Repository interface for Tag data access.
 * Abstracts the underlying database (Prisma, MongoDB, Drizzle, etc.).
 * 
 * Extensibility Note: 
 * By depending on this interface rather than a concrete implementation, 
 * the taxonomy services can remain completely unaware of the DB layer. 
 * A new DB adapter only needs to implement these methods.
 */
export interface TagRepository {
  /**
   * Persists a new Tag entity to the data store.
   */
  create(tag: Tag): Promise<Tag>;
  
  /**
   * Retrieves all available tags. 
   * (Future expansion: pagination support e.g. findAll(limit, offset))
   */
  findAll(): Promise<Tag[]>;
  
  /**
   * Finds a single tag by its unique identifier.
   */
  findById(id: string): Promise<Tag | null>;
  
  /**
   * Finds a single tag by its SEO-friendly slug.
   * Useful for public-facing tag landing pages.
   */
  findBySlug(slug: string): Promise<Tag | null>;
  
  /**
   * Performs a fuzzy or exact search on tags based on a query string.
   * Used for the Tag Selector UI auto-complete functionality.
   */
  search(query: string): Promise<Tag[]>;
  
  /**
   * Updates the analytics usage count for a specific tag.
   * Could trigger a simple increment or a full recalculation in the adapter.
   */
  updateUsage(tagId: string): Promise<void>;
}
