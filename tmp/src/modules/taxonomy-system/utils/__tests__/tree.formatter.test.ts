import { buildCategoryTree, filterCategoryTree } from "../tree.formatter";
import { Category } from "../../domain/category.model";

describe("buildCategoryTree Utility", () => {
  const mockDate = new Date("2026-01-01T00:00:00Z");
  const mockDateNew = new Date("2026-02-01T00:00:00Z");

  const createMockCategory = (overrides: Partial<Category>): Category => ({
    id: "cat-id",
    tenantId: "default-tenant",
    name: "Category",
    slug: "category",
    level: 0,
    status: "active",
    createdAt: mockDate,
    updatedAt: mockDate,
    ...overrides,
  });

  it("should handle null, undefined, or empty inputs gracefully", () => {
    // @ts-expect-error - testing invalid JS types in TS
    expect(buildCategoryTree(null)).toEqual([]);
    // @ts-expect-error - testing invalid JS types in TS
    expect(buildCategoryTree(undefined)).toEqual([]);
    expect(buildCategoryTree([])).toEqual([]);
  });

  it("should build a simple flat list of root categories", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "A", slug: "a" }),
      createMockCategory({ id: "2", name: "B", slug: "b" }),
    ];
    const tree = buildCategoryTree(list);

    expect(tree).toHaveLength(2);
    expect(tree[0].id).toBe("1");
    expect(tree[0].children).toEqual([]);
    expect(tree[1].id).toBe("2");
    expect(tree[1].children).toEqual([]);
  });

  it("should build a nested multi-tier hierarchy correctly", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Root", slug: "root" }),
      createMockCategory({ id: "2", name: "Child A", slug: "child-a", parentId: "1", level: 1 }),
      createMockCategory({ id: "3", name: "Grandchild A1", slug: "grandchild-a1", parentId: "2", level: 2 }),
      createMockCategory({ id: "4", name: "Child B", slug: "child-b", parentId: "1", level: 1 }),
    ];

    const tree = buildCategoryTree(list);

    expect(tree).toHaveLength(1);
    const root = tree[0];
    expect(root.id).toBe("1");
    expect(root.children).toHaveLength(2);

    const childA = root.children.find((c) => c.id === "2");
    const childB = root.children.find((c) => c.id === "4");

    expect(childA).toBeDefined();
    expect(childB).toBeDefined();
    expect(childA!.children).toHaveLength(1);
    expect(childA!.children[0].id).toBe("3");
    expect(childB!.children).toHaveLength(0);
  });

  it("should detect and break circular dependencies gracefully", () => {
    // Cycle: 1 -> 2 -> 3 -> 1
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Cycle 1", slug: "cycle-1", parentId: "3" }),
      createMockCategory({ id: "2", name: "Cycle 2", slug: "cycle-2", parentId: "1" }),
      createMockCategory({ id: "3", name: "Cycle 3", slug: "cycle-3", parentId: "2" }),
    ];

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
    const tree = buildCategoryTree(list);

    // Should break the cycle by promoting the node that triggered cycle-check to root
    // In our algorithm:
    // When linking 1 (parentId: 3): isAncestor(1, 3) checks if 1 is parent of 3.
    // 3's parent is 2, 2's parent is 1. Thus 1 IS an ancestor of 3.
    // Cycle is broken, 1 has parentId severed (set to undefined) and is pushed to roots.
    // When linking 2 (parentId: 1): 1 has parentId: undefined. No cycle. 2 is added as child of 1.
    // When linking 3 (parentId: 2): 2's parent is 1. No cycle. 3 is added as child of 2.
    // Result: 1 -> 2 -> 3
    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe("1");
    expect(tree[0].children).toHaveLength(1);
    expect(tree[0].children[0].id).toBe("2");
    expect(tree[0].children[0].children).toHaveLength(1);
    expect(tree[0].children[0].children[0].id).toBe("3");

    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it("should handle self-referencing nodes gracefully", () => {
    // Self reference: 1 -> 1
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Self", slug: "self", parentId: "1" }),
    ];

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
    const tree = buildCategoryTree(list);

    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe("1");
    expect(tree[0].parentId).toBeUndefined();
    expect(tree[0].children).toHaveLength(0);

    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it("should promote orphaned categories to root by default", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Orphan", slug: "orphan", parentId: "non-existent", level: 2 }),
    ];

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
    const tree = buildCategoryTree(list);

    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe("1");
    expect(tree[0].parentId).toBeUndefined();
    expect(tree[0].level).toBe(0); // Level auto-corrected to 0 because it's a root

    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it("should filter orphaned categories if handleOrphans: 'filter' option is provided", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Orphan", slug: "orphan", parentId: "non-existent" }),
      createMockCategory({ id: "2", name: "Orphan Child", slug: "orphan-child", parentId: "1" }),
    ];

    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
    const tree = buildCategoryTree(list, { handleOrphans: "filter" });

    expect(tree).toHaveLength(0);

    expect(warnSpy).toHaveBeenCalled();
    warnSpy.mockRestore();
  });

  it("should auto-correct node levels if autoCorrectLevels is true", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Root", slug: "root", level: 99 }), // incorrect level
      createMockCategory({ id: "2", name: "Child", slug: "child", parentId: "1", level: 5 }), // incorrect level
    ];

    const tree = buildCategoryTree(list, { autoCorrectLevels: true });

    expect(tree[0].level).toBe(0);
    expect(tree[0].children[0].level).toBe(1);
  });

  it("should not auto-correct node levels if autoCorrectLevels is false", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Root", slug: "root", level: 99 }),
      createMockCategory({ id: "2", name: "Child", slug: "child", parentId: "1", level: 5 }),
    ];

    const tree = buildCategoryTree(list, { autoCorrectLevels: false });

    expect(tree[0].level).toBe(99);
    expect(tree[0].children[0].level).toBe(5);
  });

  it("should sort nodes and children alphabetically by name", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "B", slug: "b" }),
      createMockCategory({ id: "2", name: "A", slug: "a" }),
      createMockCategory({ id: "3", name: "Z", slug: "z", parentId: "1" }),
      createMockCategory({ id: "4", name: "M", slug: "m", parentId: "1" }),
    ];

    const treeAsc = buildCategoryTree(list, { sortBy: "name", sortOrder: "asc" });
    expect(treeAsc[0].name).toBe("A");
    expect(treeAsc[1].name).toBe("B");
    expect(treeAsc[1].children[0].name).toBe("M");
    expect(treeAsc[1].children[1].name).toBe("Z");

    const treeDesc = buildCategoryTree(list, { sortBy: "name", sortOrder: "desc" });
    expect(treeDesc[0].name).toBe("B");
    expect(treeDesc[1].name).toBe("A");
    expect(treeDesc[0].children[0].name).toBe("Z");
    expect(treeDesc[0].children[1].name).toBe("M");
  });

  it("should sort nodes and children chronologically by createdAt", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Older Root", slug: "older", createdAt: mockDate }),
      createMockCategory({ id: "2", name: "Newer Root", slug: "newer", createdAt: mockDateNew }),
      createMockCategory({ id: "3", name: "Newer Child", slug: "nc", parentId: "1", createdAt: mockDateNew }),
      createMockCategory({ id: "4", name: "Older Child", slug: "oc", parentId: "1", createdAt: mockDate }),
    ];

    const treeAsc = buildCategoryTree(list, { sortBy: "createdAt", sortOrder: "asc" });
    expect(treeAsc[0].id).toBe("1");
    expect(treeAsc[1].id).toBe("2");
    expect(treeAsc[0].children[0].id).toBe("4"); // Older first
    expect(treeAsc[0].children[1].id).toBe("3");

    const treeDesc = buildCategoryTree(list, { sortBy: "createdAt", sortOrder: "desc" });
    expect(treeDesc[0].id).toBe("2"); // Newer first
    expect(treeDesc[1].id).toBe("1");
    expect(treeDesc[1].children[0].id).toBe("3"); // Newer first
    expect(treeDesc[1].children[1].id).toBe("4");
  });

  it("should generate parentPath breadcrumbs when generateParentPath option is active", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Computers", slug: "computers" }),
      createMockCategory({ id: "2", name: "Laptops", slug: "laptops", parentId: "1" }),
      createMockCategory({ id: "3", name: "MacBooks", slug: "macbooks", parentId: "2" }),
    ];

    const tree = buildCategoryTree(list, { generateParentPath: true });

    expect(tree[0].parentPath).toBe("Computers");
    expect(tree[0].children[0].parentPath).toBe("Computers > Laptops");
    expect(tree[0].children[0].children[0].parentPath).toBe("Computers > Laptops > MacBooks");

    const customSeparatorTree = buildCategoryTree(list, {
      generateParentPath: true,
      parentPathSeparator: " / ",
    });

    expect(customSeparatorTree[0].children[0].children[0].parentPath).toBe(
      "Computers / Laptops / MacBooks"
    );
  });

  it("should handle duplicate IDs gracefully by keeping only the latest entry and avoiding duplicate node references", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Original Root", slug: "original-root" }),
      createMockCategory({ id: "2", name: "Child", slug: "child", parentId: "1" }),
      createMockCategory({ id: "1", name: "Duplicate Root", slug: "duplicate-root" }),
    ];

    const tree = buildCategoryTree(list);

    expect(tree).toHaveLength(1);
    expect(tree[0].id).toBe("1");
    expect(tree[0].name).toBe("Duplicate Root");
    expect(tree[0].children).toHaveLength(1);
    expect(tree[0].children[0].id).toBe("2");
  });

  it("should generate ancestorIds when generateAncestorIds option is active", () => {
    const list: Category[] = [
      createMockCategory({ id: "1", name: "Computers", slug: "computers" }),
      createMockCategory({ id: "2", name: "Laptops", slug: "laptops", parentId: "1" }),
      createMockCategory({ id: "3", name: "MacBooks", slug: "macbooks", parentId: "2" }),
    ];

    const tree = buildCategoryTree(list, { generateAncestorIds: true });

    expect(tree[0].ancestorIds).toEqual([]);
    expect(tree[0].children[0].ancestorIds).toEqual(["1"]);
    expect(tree[0].children[0].children[0].ancestorIds).toEqual(["1", "2"]);
  });

  describe("filterCategoryTree Utility", () => {
    it("should return the entire tree if the query is empty", () => {
      const list = [createMockCategory({ id: "1", name: "Computers" })];
      const tree = buildCategoryTree(list);
      expect(filterCategoryTree(tree, "")).toHaveLength(1);
      expect(filterCategoryTree(tree, "   ")).toHaveLength(1);
    });

    it("should filter the tree, retaining matching children and their ancestors", () => {
      const list: Category[] = [
        createMockCategory({ id: "1", name: "Computers" }),
        createMockCategory({ id: "2", name: "Laptops", parentId: "1" }),
        createMockCategory({ id: "3", name: "Books" }),
      ];

      const tree = buildCategoryTree(list);

      const filtered = filterCategoryTree(tree, "Laptops");

      // Books is filtered out. Computers is kept because Laptops matched.
      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe("1");
      expect(filtered[0].children).toHaveLength(1);
      expect(filtered[0].children[0].id).toBe("2");
    });

    it("should keep all descendants of a matching node if keepDescendantsOfMatches is true", () => {
      const list: Category[] = [
        createMockCategory({ id: "1", name: "Computers" }),
        createMockCategory({ id: "2", name: "Laptops", parentId: "1" }),
        createMockCategory({ id: "3", name: "MacBooks", parentId: "2" }),
      ];

      const tree = buildCategoryTree(list);

      const filtered = filterCategoryTree(tree, "Computers", { keepDescendantsOfMatches: true });

      expect(filtered).toHaveLength(1);
      expect(filtered[0].children).toHaveLength(1);
      expect(filtered[0].children[0].children).toHaveLength(1);
    });

    it("should support exact matching and fuzzy path matching strategies", () => {
      const list: Category[] = [
        createMockCategory({ id: "1", name: "Computers" }),
        createMockCategory({ id: "2", name: "Laptops", parentId: "1" }),
      ];

      const tree = buildCategoryTree(list, { generateParentPath: true });

      // Exact match
      const exactFiltered = filterCategoryTree(tree, "Computers", {
        matchStrategy: "exact",
        keepDescendantsOfMatches: false,
      });
      expect(exactFiltered).toHaveLength(1);
      expect(exactFiltered[0].children).toHaveLength(0); // child "Laptops" was pruned

      // Fuzzy path match
      const fuzzyFiltered = filterCategoryTree(tree, "Computers > Laptops", {
        matchStrategy: "fuzzy",
      });
      expect(fuzzyFiltered).toHaveLength(1);
      expect(fuzzyFiltered[0].children).toHaveLength(1);
    });
  });
});
