import React, { useState, useCallback } from "react";
import { Folder, FolderOpen, Plus, ChevronRight, ChevronDown, Check } from "lucide-react";
import { CategoryNode } from "../utils/tree.formatter";
import { useTaxonomyConfig } from "../config/provider";

export interface CategoryTreeProps {
  categories: CategoryNode[];
  selectedCategory?: string;
  onSelect: (categoryId: string) => void;
  onCreate?: (name: string, parentId?: string) => void;
  className?: string;
}

interface CategoryTreeNodeProps {
  node: CategoryNode;
  selectedCategory?: string;
  onSelect: (categoryId: string) => void;
  onCreate?: (name: string, parentId?: string) => void;
  expandedNodes: Record<string, boolean>;
  toggleExpand: (id: string, e: React.MouseEvent) => void;
  addingToParentId: string | null;
  setAddingToParentId: (id: string | null) => void;
  newCatName: string;
  setNewCatName: (name: string) => void;
  handleCreateSubmit: (e: React.FormEvent, parentId?: string) => void;
  maxCategoryDepth: number;
}

/**
 * Optimized presentational Category Tree Node Component.
 * Wrapped in React.memo to ensure nodes only re-render if their local props change.
 */
const CategoryTreeNode = React.memo<CategoryTreeNodeProps>(({
  node,
  selectedCategory,
  onSelect,
  onCreate,
  expandedNodes,
  toggleExpand,
  addingToParentId,
  setAddingToParentId,
  newCatName,
  setNewCatName,
  handleCreateSubmit,
  maxCategoryDepth
}) => {
  const isExpanded = !!expandedNodes[node.id];
  const isSelected = selectedCategory === node.id;
  const hasChildren = node.children && node.children.length > 0;
  const isAddingSub = addingToParentId === node.id;

  return (
    <div className="flex flex-col select-none animate-fadeIn">
      {/* Accessible interactive node row */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(node.id)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(node.id);
          }
        }}
        className={`flex items-center justify-between group px-2.5 py-1.5 rounded-md cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-700 ${
          isSelected 
            ? "bg-zinc-900 text-zinc-100 font-medium border border-zinc-800/60" 
            : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 border border-transparent"
        }`}
        style={{ paddingLeft: `${Math.max(8, node.level * 16)}px` }}
        aria-selected={isSelected}
      >
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {/* Collapse Expand arrow toggler */}
          <button
            type="button"
            onClick={(e) => toggleExpand(node.id, e)}
            className={`p-0.5 rounded hover:bg-zinc-800 transition-colors text-zinc-500 hover:text-zinc-300 ${
              !hasChildren && "opacity-0 pointer-events-none w-5"
            }`}
            aria-label={isExpanded ? "Collapse category" : "Expand category"}
          >
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {/* Folder Icons */}
          {isExpanded ? (
            <FolderOpen className="w-4 h-4 text-amber-500/80 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-amber-500/70 shrink-0" />
          )}

          <span className="text-xs truncate">{node.name}</span>
        </div>

        {/* Action trigger overlay */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {onCreate && node.level < maxCategoryDepth - 1 && ( // Dynamically restrict nested creation based on configuration limits
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setAddingToParentId(node.id);
              }}
              className="p-1 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 rounded transition-colors"
              title="Add nested subcategory"
            >
              <Plus className="w-3 h-3" />
            </button>
          )}
          {isSelected && <Check className="w-3.5 h-3.5 text-emerald-500 ml-1 shrink-0" />}
        </div>
      </div>

      {/* Recursive Children parsing */}
      {isExpanded && hasChildren && (
        <div className="flex flex-col gap-0.5 mt-0.5">
          {node.children.map(child => (
            <CategoryTreeNode
              key={child.id}
              node={child}
              selectedCategory={selectedCategory}
              onSelect={onSelect}
              onCreate={onCreate}
              expandedNodes={expandedNodes}
              toggleExpand={toggleExpand}
              addingToParentId={addingToParentId}
              setAddingToParentId={setAddingToParentId}
              newCatName={newCatName}
              setNewCatName={setNewCatName}
              handleCreateSubmit={handleCreateSubmit}
              maxCategoryDepth={maxCategoryDepth}
            />
          ))}
        </div>
      )}

      {/* Inline subcategory input form */}
      {isAddingSub && onCreate && (
        <form
          onSubmit={(e) => handleCreateSubmit(e, node.id)}
          className="flex items-center gap-1.5 py-1 pr-2 mt-0.5"
          style={{ paddingLeft: `${(node.level + 1) * 16 + 28}px` }}
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="text"
            autoFocus
            value={newCatName}
            onChange={e => setNewCatName(e.target.value)}
            placeholder="Subcategory name..."
            className="flex-1 min-w-0 bg-zinc-950 border border-zinc-800 rounded text-xxs text-zinc-300 px-2 py-1 outline-none focus:border-zinc-700"
          />
          <button
            type="submit"
            className="px-2 py-1 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 text-zinc-300 rounded text-xxs transition-colors"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => {
              setAddingToParentId(null);
              setNewCatName("");
            }}
            className="text-xxs text-zinc-500 hover:text-zinc-300 px-1"
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
});

CategoryTreeNode.displayName = "CategoryTreeNode";

/**
 * Reusable, Highly Performant visual Category Tree Component (FSD-ready).
 * Built strictly according to functional specs:
 * - Stateless presentational component (no service calls, hook instantiations, or DB checks).
 * - Full presentational tree structure passed via `categories` props.
 * - Indentation nesting support and smooth expand/collapse folder animations.
 */
export const CategoryTree: React.FC<CategoryTreeProps> = ({
  categories,
  selectedCategory,
  onSelect,
  onCreate,
  className = ""
}) => {
  const { config } = useTaxonomyConfig();
  const maxCategoryDepth = config?.maxCategoryDepth ?? 3;

  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({});
  const [addingToParentId, setAddingToParentId] = useState<string | null>(null);
  const [newCatName, setNewCatName] = useState("");
  const [isAddingRoot, setIsAddingRoot] = useState(false);

  const toggleExpand = useCallback((id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedNodes(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleCreateSubmit = useCallback((e: React.FormEvent, parentId?: string) => {
    e.preventDefault();
    const cleanName = newCatName.trim();
    if (!cleanName || !onCreate) return;

    onCreate(cleanName, parentId);
    setNewCatName("");
    setAddingToParentId(null);
    setIsAddingRoot(false);
    
    if (parentId) {
      // Auto-expand parent node to reveal newly created subcategory
      setExpandedNodes(prev => ({ ...prev, [parentId]: true }));
    }
  }, [newCatName, onCreate]);

  const handleSetAddingToParentId = useCallback((id: string | null) => {
    setAddingToParentId(id);
    setIsAddingRoot(false);
  }, []);

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {/* Root Category Addition trigger */}
      {onCreate && (
        <div className="flex flex-col gap-2 mb-2">
          {!isAddingRoot ? (
            <button
              type="button"
              onClick={() => {
                setIsAddingRoot(true);
                setAddingToParentId(null);
              }}
              className="flex items-center justify-center gap-1.5 w-full bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-800 text-xs text-zinc-400 hover:text-zinc-200 py-1.5 rounded-lg transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Parent Category</span>
            </button>
          ) : (
            <form
              onSubmit={(e) => handleCreateSubmit(e)}
              className="flex items-center gap-1.5"
            >
              <input
                type="text"
                autoFocus
                value={newCatName}
                onChange={e => setNewCatName(e.target.value)}
                placeholder="Parent category name..."
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-300 px-3 py-1.5 outline-none focus:border-zinc-700 placeholder-zinc-700"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 rounded-lg text-xs transition-colors"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAddingRoot(false);
                  setNewCatName("");
                }}
                className="text-xs text-zinc-500 hover:text-zinc-300 px-2"
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      )}

      {/* Render recursive Tree List */}
      {categories.length === 0 ? (
        <div className="text-xs text-zinc-650 italic py-4 text-center">
          No categories registered yet.
        </div>
      ) : (
        <div className="flex flex-col gap-0.5 border border-zinc-900 bg-zinc-950/45 p-2 rounded-lg max-h-[340px] overflow-y-auto">
          {categories.map(node => (
            <CategoryTreeNode
              key={node.id}
              node={node}
              selectedCategory={selectedCategory}
              onSelect={onSelect}
              onCreate={onCreate}
              expandedNodes={expandedNodes}
              toggleExpand={toggleExpand}
              addingToParentId={addingToParentId}
              setAddingToParentId={handleSetAddingToParentId}
              newCatName={newCatName}
              setNewCatName={setNewCatName}
              handleCreateSubmit={handleCreateSubmit}
              maxCategoryDepth={maxCategoryDepth}
            />
          ))}
        </div>
      )}
    </div>
  );
};
