import { CategoryRepository } from "../repository/category.repository";
import { Category } from "../domain/category.model";
import { generateSlug, validateCategoryDepth } from "../domain/taxonomy.validation";
import { buildCategoryTree, CategoryNode } from "../utils/tree.formatter";
import { ServiceResponse } from "./tag.service";
import { TaxonomyConfig, DEFAULT_TAXONOMY_CONFIG } from "../config/config";

/**
 * Category Service Factory (Dependency Injection Pattern)
 * Coordinates category tree building, parent-child verification, and max depth rules.
 * Does not import any specific database technology directly.
 * 
 * @param repo - An implementation of CategoryRepository
 * @param config - Injected TaxonomyConfig settings
 */
export const createCategoryService = (
  repo: CategoryRepository,
  config: TaxonomyConfig = DEFAULT_TAXONOMY_CONFIG
) => {
  return {
    /**
     * Creates a new Category and registers it within the hierarchy.
     * Enforces slug generation, level tracking, and parent existence.
     * 
     * @param name - The category display name.
     * @param parentId - Optional ID of the parent category.
     * @returns ServiceResponse with the newly created Category or an error.
     */
    async createCategory(
      name: string,
      parentId?: string,
      tenantId: string = "default-tenant",
      status: "active" | "draft" | "archived" = "active"
    ): Promise<ServiceResponse<Category>> {
      try {
        if (!config.allowCreate) {
          return { success: false, error: "CATEGORY_CREATION_DISABLED" };
        }

        const trimmedName = name.trim();
        if (!trimmedName) {
          return { success: false, error: "CATEGORY_NAME_REQUIRED" };
        }

        // 1. Slug Generation
        const slug = generateSlug(trimmedName);
        if (!slug) {
          return { success: false, error: "INVALID_CATEGORY_NAME" };
        }

        // 2. Duplicate Prevention: Check if slug already exists
        const existingCat = await repo.findBySlug(slug);
        if (existingCat) {
          return { success: false, error: "CATEGORY_ALREADY_EXISTS" };
        }

        let level = 0;
        
        // 3. Parent Validation & Level tracking
        if (parentId) {
          const parent = await repo.findById(parentId);
          if (!parent) {
            return { success: false, error: "PARENT_CATEGORY_NOT_FOUND" };
          }

          // Validate category depth limits dynamically
          const depthCheck = validateCategoryDepth(parent, config.maxCategoryDepth);
          if (!depthCheck.success) {
            return { success: false, error: depthCheck.error };
          }

          level = depthCheck.data !== undefined ? depthCheck.data : (parent.level + 1);
        }

        const newCategory: Category = {
          id: crypto.randomUUID(),
          tenantId,
          name: trimmedName,
          slug,
          parentId: parentId || undefined,
          level,
          status,
          createdAt: new Date(),
          updatedAt: new Date()
        };

        const savedCategory = await repo.create(newCategory);
        return { success: true, data: savedCategory };
      } catch (err: any) {
        return { success: false, error: err.message || "CATEGORY_CREATION_FAILED" };
      }
    },

    /**
     * Fetches all categories and structures them into a nested hierarchy.
     * 
     * @returns ServiceResponse containing nested CategoryNodes tree structure.
     */
    async getCategoryTree(): Promise<ServiceResponse<CategoryNode[]>> {
      try {
        const flatList = await repo.findAll();
        const nestedTree = buildCategoryTree(flatList);
        return { success: true, data: nestedTree };
      } catch (err: any) {
        return { success: false, error: err.message || "CATEGORY_TREE_RETRIEVAL_FAILED" };
      }
    }
  };
};

export type CategoryService = ReturnType<typeof createCategoryService>;

/* ============================================================================
 * EXAMPLE OUTPUT STRUCTURE (getCategoryTree)
 * ============================================================================
 * [
 *   {
 *     id: "root-uuid",
 *     name: "Technology",
 *     slug: "technology",
 *     level: 0,
 *     children: [
 *       {
 *         id: "child-uuid",
 *         name: "Web Development",
 *         slug: "web-development",
 *         parentId: "root-uuid",
 *         level: 1,
 *         children: [
 *           {
 *             id: "grandchild-uuid",
 *             name: "React",
 *             slug: "react",
 *             parentId: "child-uuid",
 *             level: 2,
 *             children: []
 *           }
 *         ]
 *       }
 *     ]
 *   }
 * ]
 * ============================================================================
 */
