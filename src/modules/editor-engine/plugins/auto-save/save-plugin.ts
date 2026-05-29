import { Extension } from "@tiptap/core";
import { EditorPlugin } from "../../types";
import { SaveFormat, getContent } from "./content";
import { debounce } from "./debounce";
import { AutoSaveHandlerConfig } from "./handler";
import { withRetry, RetryOptions } from "./retry";
import { SaveStatus, generateHash, AutoSaveState } from "./state";

export interface AutoSavePluginConfig extends AutoSaveHandlerConfig {
  /**
   * Toggles whether the background auto-saving system is operational.
   */
  enableAutoSave: boolean;

  /**
   * Debouncing time delay in milliseconds before saving edits.
   */
  debounceTime: number;

  /**
   * Document format layout extraction: "html" or "json".
   * @default "html"
   */
  format?: SaveFormat;

  /**
   * Optional exponential backoff retry parameters on network failure.
   */
  retryOptions?: RetryOptions;

  /**
   * Event callback fired whenever the saving status or lastSavedAt timestamp changes.
   * Enables react-free state pub/sub coordination.
   */
  onStateChange?: (state: AutoSaveState) => void;
}

/**
 * Pluggable, Headless Auto-Save Editor Plugin.
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Pluggable Architecture - implements standard EditorPlugin contracts.
 * 2. High-Performance onUpdate Listener - intercepts edits using transaction.docChanged.
 * 3. Integrated deduplication - hashes layouts using FNV-1a to skip redundant server saves.
 * 4. Exponential Backoff Retries - resilient recovery on network fluctuations.
 * 5. Telemetry Tracking - publishes saves updates through clean event emitter channels.
 */
export function createAutoSavePlugin(config: AutoSavePluginConfig): EditorPlugin {
  const {
    enableAutoSave,
    debounceTime,
    onSave,
    onSaveSuccess,
    onSaveError,
    format = "html",
    retryOptions,
    onStateChange
  } = config;

  // Local state tracking variables (isolated in the closure)
  let status: SaveStatus = "idle";
  let lastSavedAt: number | null = null;
  let lastSavedHash: number | null = null;

  const updateState = (newStatus: SaveStatus, newTimestamp: number | null = lastSavedAt) => {
    status = newStatus;
    lastSavedAt = newTimestamp;
    if (onStateChange) {
      onStateChange({ status, lastSavedAt });
    }
  };

  // Centralized async save executor
  const executeSave = async (editorInstance: any) => {
    if (!enableAutoSave || !editorInstance) {
      return;
    }

    const content = getContent(editorInstance, format);
    if (content === null) {
      return;
    }

    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const currentHash = generateHash(contentStr);

    // Deduplication check: ignore saving if content hash is identical
    if (currentHash === lastSavedHash) {
      updateState("idle");
      return;
    }

    updateState("saving");

    try {
      if (retryOptions) {
        await withRetry(() => onSave(content), retryOptions);
      } else {
        await onSave(content);
      }

      lastSavedHash = currentHash;
      updateState("saved", Date.now());

      if (onSaveSuccess) {
        onSaveSuccess();
      }
    } catch (error) {
      updateState("error");
      if (onSaveError) {
        onSaveError(error instanceof Error ? error : new Error(String(error)));
      }
    }
  };

  // Stable debounced coordinator instance
  const debouncedSave = debounce(executeSave, debounceTime);

  const AutoSaveExtension = Extension.create({
    name: "autoSaveTrigger",

    onUpdate({ transaction, editor }) {
      if (!enableAutoSave) {
        return;
      }

      // 1. O(1) Check if structural content mutated
      if (!transaction || !transaction.docChanged) {
        return;
      }

      // 2. Dispatch save triggers safely
      debouncedSave(editor);
    }
  });

  return {
    name: "auto-save",
    extensions: [AutoSaveExtension]
  };
}
