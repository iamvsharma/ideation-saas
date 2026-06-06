import { useState, useEffect, useCallback, useMemo } from "react";
import { useTaxonomyConfig } from "../config/provider";
import { createMetadataService } from "../services/metadata.service";
import { TaxonomyMetadata } from "../domain/metadata.model";

/**
 * Reusable React Hook for Managing Entity/Post Metadata.
 * Strictly decoupled from database operations—only interacts with MetadataService.
 * Exposes a clean API for loading, locally staging, and persisting SEO framing metadata.
 * 
 * @param postId - Unique identifier of the active post or content entity
 * @param defaultAuthorId - Fallback author ID to bootstrap initial metadata shape
 */
export const useMetadata = (postId: string, defaultAuthorId: string = "") => {
  const { repositories, config } = useTaxonomyConfig();

  // 1. Dependency Injection: Instantiate MetadataService via context repository and dynamic config
  const metadataService = useMemo(
    () => createMetadataService(repositories.metadata, config),
    [repositories.metadata, config]
  );

  // 2. State Design
  const [metadata, setMetadata] = useState<TaxonomyMetadata>({
    authorId: defaultAuthorId,
    seoTitle: "",
    seoDescription: "",
    canonicalUrl: "",
    featuredImage: "",
    thumbnail: ""
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Fetches metadata by postId and updates local state.
   * Interacts strictly with the service layer.
   */
  const fetchMetadata = useCallback(async () => {
    if (!postId) return;
    setLoading(true);
    setError(null);
    try {
      const response = await metadataService.getMetadata(postId, defaultAuthorId);
      if (response.success) {
        setMetadata(response.data);
      } else {
        setError(response.error);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load metadata.");
    } finally {
      setLoading(false);
    }
  }, [postId, defaultAuthorId, metadataService]);

  /**
   * Clean local update pattern.
   * Modifies local metadata state instantly for live UI preview fields 
   * without executing costly database mutations.
   * 
   * @param updates - Object slice containing field updates
   */
  const updateMetadata = useCallback((
    updates: Partial<Pick<TaxonomyMetadata, "featuredImage" | "seoTitle" | "seoDescription" | "canonicalUrl" | "thumbnail">>
  ) => {
    setMetadata(prev => ({
      ...prev,
      ...updates
    }));
  }, []);

  /**
   * Persists the staged metadata state to the database via service layer.
   * Handles server-side character constraints dynamically.
   */
  const saveMetadata = useCallback(async (): Promise<boolean> => {
    if (!postId) {
      setError("POST_ID_REQUIRED");
      return false;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await metadataService.saveMetadata(postId, metadata);
      if (response.success) {
        return true;
      } else {
        setError(response.error);
        return false;
      }
    } catch (err: any) {
      setError(err.message || "Failed to save metadata.");
      return false;
    } finally {
      setLoading(false);
    }
  }, [postId, metadata, metadataService]);

  // Sync state whenever postId changes
  useEffect(() => {
    fetchMetadata();
  }, [fetchMetadata]);

  return {
    metadata,
    loading,
    error,
    fetchMetadata,
    updateMetadata,
    saveMetadata
  };
};

/* ============================================================================
 * EXAMPLE USAGE IN EDITING PANEL UI COMPONENT
 * ============================================================================
 * 
 * import { useMetadata } from "@taxonomy/hooks/use-metadata";
 * 
 * export const SEOMetadataPanel = ({ postId }: { postId: string }) => {
 *   const {
 *     metadata,
 *     loading,
 *     error,
 *     updateMetadata,
 *     saveMetadata
 *   } = useMetadata(postId, "current-user-id");
 * 
 *   const handleSave = async () => {
 *     const success = await saveMetadata();
 *     if (success) {
 *       alert("SEO Metadata Saved Successfully!");
 *     }
 *   };
 * 
 *   return (
 *     <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-lg">
 *       <label className="text-xs text-zinc-400">SEO Meta Title</label>
 *       <input
 *         type="text"
 *         value={metadata.seoTitle || ""}
 *         onChange={e => updateMetadata({ seoTitle: e.target.value })}
 *         className="w-full bg-zinc-900 text-xs p-2 text-zinc-200 mt-1 rounded border border-zinc-800"
 *       />
 *       
 *       <label className="text-xs text-zinc-400 mt-3 block">SEO Meta Description</label>
 *       <textarea
 *         value={metadata.seoDescription || ""}
 *         onChange={e => updateMetadata({ seoDescription: e.target.value })}
 *         className="w-full bg-zinc-900 text-xs p-2 text-zinc-200 mt-1 rounded border border-zinc-800 min-h-[60px]"
 *       />
 * 
 *       <button
 *         onClick={handleSave}
 *         disabled={loading}
 *         className="mt-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-4 py-2 rounded"
 *       >
 *         {loading ? "Saving..." : "Save Config"}
 *       </button>
 *       
 *       {error && <p className="text-rose-500 text-xxs mt-2">{error}</p>}
 *     </div>
 *   );
 * };
 * ============================================================================
 */
