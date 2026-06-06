import { useState, useEffect, useCallback, useMemo } from "react";
import { useTaxonomyConfig } from "../config/provider";
import { Category } from "../domain/category.model";
import { createCategoryService } from "../services/category.service";
import { CategoryNode } from "../utils/tree.formatter";

/**
 * Reusable React Hook for Hierarchical Category management.
 * Strictly decoupled from repositories—delegates tree construction and depth logic to CategoryService.
 * 
 * @param initialSelectedCategory - Optional starting selected Category.
 */
export const useCategories = (initialSelectedCategory: Category | null = null) => {
  const { repositories, config } = useTaxonomyConfig();

  // 1. Instantiate pure CategoryService using dependency-injected repository and config
  const categoryService = useMemo(
    () => createCategoryService(repositories.categories, config),
    [repositories.categories, config]
  );

  // 2. State Design
  const [categories, setCategories] = useState<CategoryNode[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(initialSelectedCategory);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches the formatted category tree from the service layer.
   * Does NOT build the tree locally.
   */
  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await categoryService.getCategoryTree();
      if (response.success) {
        setCategories(response.data);
      } else {
        setError(response.error);
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch categories.");
    } finally {
      setLoading(false);
    }
  }, [categoryService]);

  /**
   * Triggers category creation.
   * Delegates depth limit guards and ancestor verification to the service.
   */
  const createCategory = useCallback(async (name: string, parentId?: string): Promise<Category | null> => {
    setError(null);
    setLoading(true);
    try {
      const response = await categoryService.createCategory(name, parentId);
      if (!response.success) {
        setError(response.error);
        return null;
      }

      const newCategory = response.data;
      // Refresh category tree dynamically to show the new node
      await fetchCategories();
      return newCategory;
    } catch (err: any) {
      setError(err.message || "Failed to create category.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [categoryService, fetchCategories]);

  /**
   * Handles single category selection state.
   */
  const selectCategory = useCallback((category: Category | null) => {
    setSelectedCategory(category);
  }, []);

  // Fetch hierarchical category tree on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return {
    categories,
    selectedCategory,
    loading,
    error,
    fetchCategories,
    createCategory,
    selectCategory
  };
};

/* ============================================================================
 * EXAMPLE USAGE IN REACT COMPONENT
 * ============================================================================
 * 
 * import { useCategories } from "@taxonomy/hooks/use-categories";
 * 
 * export const CustomCategoryPanel = () => {
 *   const {
 *     categories, // Nested CategoryNode[]
 *     selectedCategory,
 *     loading,
 *     createCategory,
 *     selectCategory
 *   } = useCategories();
 * 
 *   const renderTreeNodes = (nodes: any[]) => {
 *     return nodes.map(node => (
 *       <div key={node.id} style={{ paddingLeft: node.level * 12 }}>
 *         <span onClick={() => selectCategory(node)}>
 *           {node.name} {selectedCategory?.id === node.id && "✓"}
 *         </span>
 *         {node.children.length > 0 && renderTreeNodes(node.children)}
 *       </div>
 *     ));
 *   };
 * 
 *   return (
 *     <div>
 *       {loading ? <p>Loading tree...</p> : renderTreeNodes(categories)}
 *       <button onClick={() => createCategory("Sub-Topic", selectedCategory?.id)}>
 *         Create child category
 *       </button>
 *     </div>
 *   );
 * };
 * ============================================================================
 */
