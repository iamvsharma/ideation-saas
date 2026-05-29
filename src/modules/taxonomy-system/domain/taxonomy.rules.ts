import { Tag } from "./tag.model";
import { Category } from "./category.model";
import { validateTagLimit, validateCategoryDepth, ValidationResult } from "./taxonomy.validation";

/**
 * Rule: One Category per Post
 * Enforces a strict 1:1 relationship between a content entity and its primary category.
 */
export const enforceCategoryAssignment = (
  categoryId: string,
  existingCategoryId?: string | null
): ValidationResult<string> => {
  // Logic: In our strict domain, any new assignment replaces the old one,
  // ensuring the "Only One" rule is physically enforced by the data structure.
  if (!categoryId) {
    return { success: false, error: "CATEGORY_ID_REQUIRED", code: "MISSING_DATA" };
  }
  
  return { success: true, data: categoryId };
};

/**
 * Rule: Tag Orchestration
 * Enforces Uniqueness, Sanitization, and Maximum Limits.
 */
export const enforceTagAssignment = (
  newTags: string[],
  currentTags: string[] = [],
  maxTagsLimit: number = 6
): ValidationResult<string[]> => {
  // 1. Uniqueness: Remove duplicates using a Set
  const uniqueTags = Array.from(new Set([...currentTags, ...newTags]));

  // 2. Limit Validation: Use the dynamic limit parameter
  const limitCheck = validateTagLimit(uniqueTags, maxTagsLimit);
  if (!limitCheck.success) {
    return limitCheck as ValidationResult<string[]>;
  }

  // 3. Sanitization: Ensure no empty or whitespace-only tags
  const cleanTags = uniqueTags
    .map(t => t.trim())
    .filter(t => t.length > 0);

  return { success: true, data: cleanTags };
};

/**
 * Rule: Category Integrity
 * Validates that a category can be assigned based on its position in the hierarchy.
 */
export const validateCategoryAssignment = (
  targetCategory: Category,
  allCategories: Category[],
  maxDepthLimit: number = 3
): ValidationResult => {
  // 1. Hierarchy Validation: Ensure we haven't exceeded the max depth
  const depthCheck = validateCategoryDepth(targetCategory, maxDepthLimit);
  if (!depthCheck.success) {
    return depthCheck;
  }

  // 2. Ancestry Integrity: Ensure the parent (if any) exists in the system
  if (targetCategory.parentId) {
    const parentExists = allCategories.some(c => c.id === targetCategory.parentId);
    if (!parentExists) {
      return { 
        success: false, 
        error: "PARENT_CATEGORY_NOT_FOUND", 
        code: "INVALID_HIERARCHY" 
      };
    }
  }

  return { success: true };
};
