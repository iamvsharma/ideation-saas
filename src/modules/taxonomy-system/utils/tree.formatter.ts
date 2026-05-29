import { Category } from "../domain/category.model";

/**
 * Node structure for the visual/hierarchical category representation.
 * Extends the flat Category entity with recursive child arrays.
 */
export interface CategoryNode extends Category {
  children: CategoryNode[];
  /**
   * Breadcrumb string representing the full structural path of the category ancestry.
   * Format: "Computers > Laptops > MacBooks"
   */
  parentPath?: string;
  /**
   * Flat list containing all ancestor parent category IDs in lineage order.
   * Highly optimized for immediate ancestry and structural directory filtering.
   * Format: ["computers-root-uuid", "laptops-child-uuid"]
   */
  ancestorIds?: string[];
}

/**
 * Options to configure tree construction, cycle-handling, and presentation behavior.
 */
export interface BuildCategoryTreeOptions {
  /**
   * Strategy for dealing with orphaned categories (categories with parentId set,
   * but the referenced parent is not present in the input list).
   * - "promote-to-root": Promotes the orphaned category to the root level.
   * - "filter": Removes the orphaned category and its entire sub-hierarchy.
   * @default "promote-to-root"
   */
  handleOrphans?: "promote-to-root" | "filter";

  /**
   * Automatically re-calculate and correct each node's `level` field based on its
   * actual calculated depth in the generated tree (0 for root, 1 for child, etc.).
   * This is critical to ensure UI indentation margins render correctly in standard components.
   * @default true
   */
  autoCorrectLevels?: boolean;

  /**
   * Property name to sort tree nodes and child arrays.
   * - "name": Case-insensitive alphabetical sorting.
   * - "createdAt": Chronological sorting by creation date.
   * - "none": Retain native input list order.
   * @default "none"
   */
  sortBy?: "name" | "createdAt" | "none";

  /**
   * Direction of sorting if sortBy is set.
   * @default "asc"
   */
  sortOrder?: "asc" | "desc";

  /**
   * Whether to construct and append the full breadcrumb lineage path to the `parentPath`
   * property of each category node (e.g. "Computers > Laptops > MacBooks").
   * Highly optimized for select panels, autocomplete widgets, and search indexing.
   * @default false
   */
  generateParentPath?: boolean;

  /**
   * Delimiter token to separate breadcrumb path nodes if generateParentPath is enabled.
   * @default " > "
   */
  parentPathSeparator?: string;

  /**
   * Whether to construct and append a flat list of parent ancestor IDs to the
   * `ancestorIds` property of each category node (e.g. ["root-id", "child-id"]).
   * Highly optimized for immediate structural directory search filtering without deep recursions.
   * @default false
   */
  generateAncestorIds?: boolean;
}

/**
 * Options to configure taxonomy tree search and filtering.
 */
export interface FilterCategoryTreeOptions {
  /**
   * Search match strategy:
   * - "exact": Case-insensitive exact match of category name.
   * - "contains": Substring match of category name.
   * - "fuzzy": Safe substring match across both category name and compiled parentPath.
   * @default "contains"
   */
  matchStrategy?: "exact" | "contains" | "fuzzy";

  /**
   * Preserve all matching nodes' subtree/descendants, even if those descendants don't
   * directly match the filter query.
   * @default true
   */
  keepDescendantsOfMatches?: boolean;
}

/**
 * Pure, stateless utility function to compile a nested category tree structure
 * from a flat database entity array.
 * 
 * Features production-grade hardening:
 * 1. Safe parameter validation guarding against undefined/null arrays.
 * 2. Immutable shallow cloning to prevent side-effects on original domain objects.
 * 3. Linear-time parent mapping to keep complex taxonomy compilations at O(N) performance.
 * 4. Cycle detection and auto-healing: breaks circular dependencies and promotes nodes to roots.
 * 5. Level correction: dynamically adjusts visual levels to prevent rendering layout shifts.
 * 6. Elite sorting optimization: extracts single-instantiated collators and time conversion
 *    functions to prevent redundant allocations during O(N log N) recursive sorting runs.
 * 7. Structural indexing: dynamically generates flat search-friendly breadcrumb parentPaths.
 * 8. Entity deduplication: safely prevents double-linking of categories with duplicate IDs.
 * 9. Ancestor indexing: compiles flat arrays of ancestor IDs for fast catalog filtering queries.
 * 
 * @param categories - Flat array of Category entities
 * @param options - Custom configuration flags for tree tuning
 * @returns An array of top-level CategoryNodes containing nested children lists
 */
export const buildCategoryTree = (
  categories: Category[],
  options: BuildCategoryTreeOptions = {}
): CategoryNode[] => {
  // 1. Guard against invalid inputs (e.g. database returns null/undefined or malformed responses)
  if (!categories || !Array.isArray(categories)) {
    return [];
  }

  // Resolve config options with robust defaults
  const {
    handleOrphans = "promote-to-root",
    autoCorrectLevels = true,
    sortBy = "none",
    sortOrder = "asc",
    generateParentPath = false,
    parentPathSeparator = " > ",
    generateAncestorIds = false,
  } = options;

  const map = new Map<string, CategoryNode>();
  const roots: CategoryNode[] = [];

  // Filter out any invalid items with missing or empty IDs to prevent pollution
  const cleanCategories = categories.filter(
    (cat): cat is Category =>
      cat !== null &&
      typeof cat === "object" &&
      typeof cat.id === "string" &&
      cat.id.trim() !== ""
  );

  // 2. Map all items with a shallow copy to achieve pure immutability and initialize child arrays
  // Duplicate IDs will naturally overwrite, retaining only the latest entry
  cleanCategories.forEach((cat) => {
    map.set(cat.id, {
      ...cat,
      children: [],
    });
  });

  /**
   * Helper trace function to perform deep cycle checking.
   * Traverses upwards through parent references to determine if linking `childId`
   * as a descendant of `parentId` would create a circular reference.
   */
  const isAncestor = (childId: string, parentId: string): boolean => {
    let currentParentId: string | undefined = parentId;
    const visited = new Set<string>();

    while (currentParentId) {
      if (currentParentId === childId) {
        return true;
      }
      if (visited.has(currentParentId)) {
        // Enforces termination if there is already a pre-existing circle in ancestry
        return true;
      }
      visited.add(currentParentId);
      const parentNode = map.get(currentParentId);
      currentParentId = parentNode?.parentId;
    }
    return false;
  };

  // 3. Construct parent-child relationships while validating cyclic references and orphans
  // Iterating over unique map values instead of the raw array prevents duplicate reference linking
  map.forEach((node) => {
    const parentId = node.parentId;
    const hasParent = parentId && map.has(parentId);

    if (hasParent) {
      const parentNodeId = parentId!;

      if (isAncestor(node.id, parentNodeId)) {
        console.warn(
          `[buildCategoryTree] Circular reference detected at Category (ID: "${node.id}", parentId: "${parentId}"). Severing link to heal tree structure.`
        );
        // Sever relationships: clear parent reference and promote to root
        node.parentId = undefined;
        roots.push(node);
      } else {
        const parentNode = map.get(parentNodeId);
        if (parentNode) {
          parentNode.children.push(node);
        } else {
          roots.push(node);
        }
      }
    } else {
      // Category is either explicitly a root, or references a non-existent parent (orphan)
      if (parentId) {
        if (handleOrphans === "filter") {
          console.warn(
            `[buildCategoryTree] Orphaned Category (ID: "${node.id}", parentId: "${parentId}") filtered out according to active policy.`
          );
          return; // Skip adding node or its descendants
        }
        console.warn(
          `[buildCategoryTree] Orphaned Category (ID: "${node.id}", parentId: "${parentId}") promoted to root.`
        );
        node.parentId = undefined; // Align data model with promoted state
      }
      roots.push(node);
    }
  });

  // 4. Create and optimize the sorting comparator factory
  const createSortComparator = (): ((a: CategoryNode, b: CategoryNode) => number) | null => {
    if (sortBy === "none") return null;

    const isDesc = sortOrder === "desc";

    if (sortBy === "name") {
      // Single-instance Collator definition to prevent high GC overhead from standard localeCompare
      const collator = new Intl.Collator(undefined, {
        sensitivity: "base",
        numeric: true,
      });
      return (a, b) => {
        const comparison = collator.compare(a.name, b.name);
        return isDesc ? -comparison : comparison;
      };
    }

    if (sortBy === "createdAt") {
      const getTime = (val: Date | string | number): number => {
        if (val instanceof Date) return val.getTime();
        if (typeof val === "number") return val;
        return new Date(val).getTime();
      };
      return (a, b) => {
        const timeA = getTime(a.createdAt);
        const timeB = getTime(b.createdAt);
        return isDesc ? timeB - timeA : timeA - timeB;
      };
    }

    return null;
  };

  const sortComparator = createSortComparator();

  // 5. Recursive post-processor to update levels and apply deterministic sorting
  const processNode = (
    node: CategoryNode,
    calculatedLevel: number,
    ancestorNames: string[] = [],
    ancestors: string[] = []
  ) => {
    if (autoCorrectLevels) {
      node.level = calculatedLevel;
    }

    // Build parentPath list if the generator flag is enabled
    const currentLineage = [...ancestorNames, node.name];
    if (generateParentPath) {
      node.parentPath = currentLineage.join(parentPathSeparator);
    }

    // Build ancestorIds array if the indexer flag is enabled
    if (generateAncestorIds) {
      node.ancestorIds = ancestors;
    }

    const nextAncestors = [...ancestors, node.id];

    if (node.children.length > 0) {
      // Sort children with the optimized comparator if available
      if (sortComparator) {
        node.children.sort(sortComparator);
      }

      // Deep recursion for sub-hierarchy
      node.children.forEach((child) =>
        processNode(child, calculatedLevel + 1, currentLineage, nextAncestors)
      );
    }
  };

  // Run the recursive processor on all root nodes
  roots.forEach((root) => processNode(root, 0));

  // 6. Apply sorting on the final top-level roots array if applicable
  if (sortComparator) {
    roots.sort(sortComparator);
  }

  return roots;
};

/**
 * Highly optimized, pure helper function to filter/search a CategoryNode tree.
 * Preserves the structural hierarchy: if a nested child matches the search query,
 * all its preceding ancestors are preserved so the tree structure remains intact.
 * 
 * @param tree - Compiled CategoryNode tree
 * @param query - The search query string
 * @param options - Match and traversal strategies
 * @returns A new filtered CategoryNode tree structure containing shallow clones of preserved branches
 */
export const filterCategoryTree = (
  tree: CategoryNode[],
  query: string,
  options: FilterCategoryTreeOptions = {}
): CategoryNode[] => {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    // If query is empty, return the tree unmodified
    return [...tree];
  }

  const { matchStrategy = "contains", keepDescendantsOfMatches = true } = options;

  // Match evaluator function
  const isMatch = (node: CategoryNode): boolean => {
    const nodeName = node.name.toLowerCase();
    const nodePath = node.parentPath ? node.parentPath.toLowerCase() : "";

    if (matchStrategy === "exact") {
      return nodeName === trimmed;
    }
    if (matchStrategy === "fuzzy") {
      return nodeName.includes(trimmed) || nodePath.includes(trimmed);
    }
    // "contains" default
    return nodeName.includes(trimmed);
  };

  // Helper recursive filter function
  const filterNodes = (nodes: CategoryNode[]): CategoryNode[] => {
    const filtered: CategoryNode[] = [];

    nodes.forEach((node) => {
      const nodeMatches = isMatch(node);

      if (nodeMatches && keepDescendantsOfMatches) {
        // Keep node and all of its nested children as-is
        filtered.push({ ...node });
      } else {
        // Recursively check children
        const filteredChildren = filterNodes(node.children);

        if (filteredChildren.length > 0) {
          // If at least one child matches, we preserve this node and attach the filtered children list
          filtered.push({
            ...node,
            children: filteredChildren,
          });
        } else if (nodeMatches) {
          // Keep this node with empty children
          filtered.push({
            ...node,
            children: [],
          });
        }
      }
    });

    return filtered;
  };

  return filterNodes(tree);
};
