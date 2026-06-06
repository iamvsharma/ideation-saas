import { useState, useEffect, useCallback, useMemo } from "react";
import { useTaxonomyConfig } from "../config/provider";
import { createTagService } from "../services/tag.service";
import { Tag } from "../domain/tag.model";
import { enforceTagAssignment } from "../domain/taxonomy.rules";

/**
 * Reusable React Hook for Tag State Management.
 * Strictly decoupled from database and repository layers—only communicates with the TagService.
 * 
 * @param initialSelectedTags - Pre-selected tags array (optional)
 */
export const useTags = (initialSelectedTags: Tag[] = []) => {
  const { repositories, config } = useTaxonomyConfig();
  
  // 1. Dependency Injection: Instantiate service layer using injected repository and dynamic config
  const tagService = useMemo(() => createTagService(repositories.tags, config), [repositories.tags, config]);

  // 2. State Design
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTags, setSelectedTags] = useState<Tag[]>(initialSelectedTags);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Sync selectedTags reactively if initialSelectedTags changes from parent state
  const serializedInitial = JSON.stringify(initialSelectedTags);
  useEffect(() => {
    setSelectedTags(initialSelectedTags);
  }, [serializedInitial]);

  /**
   * Loads all/available tags on initialization or on demand.
   * Interacts strictly with the service layer.
   */
  const fetchTags = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await tagService.searchTags("");
      if (response.success) {
        setTags(response.data);
      } else {
        setError(response.error);
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch tags.");
    } finally {
      setLoading(false);
    }
  }, [tagService]);

  /**
   * Real-time search terms query execution.
   */
  const searchTags = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await tagService.searchTags(query);
      if (response.success) {
        setTags(response.data);
      } else {
        setError(response.error);
      }
    } catch (err: any) {
      setError(err.message || "Failed to search tags.");
    } finally {
      setLoading(false);
    }
  }, [tagService]);

  /**
   * Idempotent tag creation.
   */
  const createTag = useCallback(async (name: string): Promise<Tag | null> => {
    setError(null);
    setLoading(true);
    try {
      const response = await tagService.createTag(name);
      if (!response.success) {
        setError(response.error);
        return null;
      }

      const newTag = response.data;
      setTags(prev => {
        // Prevent duplicate local options
        if (prev.some(t => t.slug === newTag.slug)) return prev;
        return [...prev, newTag];
      });

      return newTag;
    } catch (err: any) {
      setError(err.message || "Failed to create tag.");
      return null;
    } finally {
      setLoading(false);
    }
  }, [tagService]);

  /**
   * Multi-select tag inclusion.
   * Enforces SEO constraints using our domain validation layer.
   */
  const selectTag = useCallback(async (tag: Tag) => {
    setError(null);

    // Enforce SEO max limits at the domain-rules level
    const currentTagNames = selectedTags.map(t => t.name);
    const ruleCheck = enforceTagAssignment([tag.name], currentTagNames, config.maxTags);

    if (!ruleCheck.success) {
      setError(ruleCheck.error);
      return;
    }

    setSelectedTags(prev => {
      if (prev.some(t => t.id === tag.id)) return prev;
      return [...prev, tag];
    });

    // Fire usage analytics increment asynchronously
    await tagService.incrementTagUsage(tag.id);
  }, [selectedTags, tagService]);

  /**
   * Multi-select tag exclusion.
   */
  const removeTag = useCallback((tagId: string) => {
    setError(null);
    setSelectedTags(prev => prev.filter(t => t.id !== tagId));
  }, []);

  // Auto-fetch available tags on mount
  useEffect(() => {
    fetchTags();
  }, [fetchTags]);

  return {
    tags,
    selectedTags,
    loading,
    error,
    fetchTags,
    searchTags,
    createTag,
    selectTag,
    removeTag
  };
};

/* ============================================================================
 * EXAMPLE USAGE IN REACT UI COMPONENT
 * ============================================================================
 * 
 * import { useTags } from "@taxonomy/hooks/use-tags";
 * 
 * export const CustomTagPanel = () => {
 *   const {
 *     tags,
 *     selectedTags,
 *     loading,
 *     error,
 *     searchTags,
 *     createTag,
 *     selectTag,
 *     removeTag
 *   } = useTags();
 * 
 *   return (
 *     <div>
 *       {selectedTags.map(t => (
 *         <span key={t.id}>{t.name} <button onClick={() => removeTag(t.id)}>x</button></span>
 *       ))}
 *       <input onChange={e => searchTags(e.target.value)} />
 *       {tags.map(t => (
 *         <button key={t.id} onClick={() => selectTag(t)}>Select {t.name}</button>
 *       ))}
 *     </div>
 *   );
 * };
 * ============================================================================
 */
