import { Tag } from "./tag.model";
import { Category } from "./category.model";

/**
 * Standardized Validation Result
 */
export type ValidationResult<T = void> = 
  | { success: true; data?: T }
  | { success: false; error: string; code: string };

/**
 * 1. Slug Generation Logic
 * Enforces SEO standards and URL safety.
 */
export const generateSlug = (name: string): string => {
  return name
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")     // Replace spaces with -
    .replace(/[^\w-]+/g, "")  // Remove all non-word chars
    .replace(/--+/g, "-")     // Replace multiple - with single -
    .replace(/^-+/, "")       // Trim - from start of text
    .replace(/-+$/, "");      // Trim - from end of text
};

/**
 * 2. Tag Limit Enforcement
 * Prevents metadata bloat and SEO dilution.
 */
export const validateTagLimit = (
  tags: string[] | Tag[], 
  maxLimit: number = 6
): ValidationResult => {
  if (tags.length >= maxLimit) {
    return { 
      success: false, 
      error: `Maximum tag limit of ${maxLimit} exceeded.`, 
      code: "MAX_TAG_LIMIT_EXCEEDED" 
    };
  }
  
  return { success: true };
};

/**
 * 3. Category Depth Validation
 * Prevents overly complex hierarchies that hurt UX and discovery.
 */
export const validateCategoryDepth = (
  parentCategory?: Category | null,
  maxDepth: number = 3
): ValidationResult<number> => {
  const currentLevel = parentCategory ? parentCategory.level + 1 : 0;

  if (currentLevel >= maxDepth) {
    return {
      success: false,
      error: `Maximum category depth of ${maxDepth} levels exceeded.`,
      code: "MAX_DEPTH_EXCEEDED"
    };
  }

  return { success: true, data: currentLevel };
};

/**
 * 4. Metadata Validator
 * Validates SEO title and description bounds to prevent SEO penalties.
 */
export const validateMetadata = (
  seoTitle?: string,
  seoDescription?: string,
  maxTitle: number = 70,
  maxDesc: number = 160
): ValidationResult => {
  if (seoTitle && seoTitle.length > maxTitle) {
    return {
      success: false,
      error: `SEO title must be ${maxTitle} characters or less.`,
      code: "SEO_TITLE_TOO_LONG"
    };
  }

  if (seoDescription && seoDescription.length > maxDesc) {
    return {
      success: false,
      error: `SEO description must be ${maxDesc} characters or less.`,
      code: "SEO_DESCRIPTION_TOO_LONG"
    };
  }

  return { success: true };
};
