import { Category } from "@taxonomy/domain/category.model";

/**
 * Repository interface for Category data access.
 * Handles operations related to hierarchical category structures.
 * 
 * Extensibility Note:
 * Any underlying DB adapter implementing this interface must be able
 * to return categories in a way that allows the services to reconstruct
 * the parent-child tree hierarchy based on parentId and level.
 */
export interface CategoryRepository {
  /**
   * Persists a new category into the data store.
   */
  create(category: Category): Promise<Category>;
  
  /**
   * Retrieves all categories.
   * Typically used to build the full category hierarchy tree.
   */
  findAll(): Promise<Category[]>;
  
  /**
   * Finds a specific category by its unique ID.
   */
  findById(id: string): Promise<Category | null>;
  
  /**
   * Finds a category by its SEO-friendly slug.
   */
  findBySlug(slug: string): Promise<Category | null>;
}
