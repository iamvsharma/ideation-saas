"use client";

import { useState, useCallback, useRef } from "react";
import { useDebouncedCallback, getContent, SaveFormat, AutoSaveHandlerConfig, generateHash, withRetry, RetryOptions } from "../plugins/auto-save";
import { EditorInstance } from "../types";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export interface AutoSaveSystemConfig {
  /**
   * Toggles whether the auto-save trigger is active.
   */
  enableAutoSave: boolean;

  /**
   * Debouncing time delay in milliseconds before saving.
   */
  debounceTime: number;
}

export interface UseAutoSaveOptions extends AutoSaveHandlerConfig {
  /**
   * Pluggable configuration values.
   * Restricts hardcoded defaults and ensures we always read state dynamically.
   */
  config: AutoSaveSystemConfig;

  /**
   * Desired compilation saving format: "html" or "json".
   * @default "html"
   */
  format?: SaveFormat;

  /**
   * Optional exponential backoff retry parameters for network robustness.
   */
  retryOptions?: RetryOptions;
}

export interface UseAutoSaveResult {
  /**
   * Current async save status telemetry.
   */
  status: SaveStatus;

  /**
   * Epoch timestamp in milliseconds of the last successful save cycle.
   */
  lastSavedAt: number | null;

  /**
   * Triggers the debounced save cycle. Safely resets timers on typing inputs.
   * Becomes a no-op if enableAutoSave is configured as false.
   */
  triggerSave: (editor: EditorInstance | null) => void;

  /**
   * Bypasses active debounce timers and forces an immediate synchronous save.
   * Becomes a no-op if enableAutoSave is configured as false.
   */
  forceSave: (editor: EditorInstance | null) => Promise<void>;
}

/**
 * Headless React State hook orchestrator managing Auto-Save cycles.
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Fully client-boundary safe ("use client").
 * 2. Configuration Integration - reads enableAutoSave and debounceTime directly from injected configs.
 * 3. High-Performance Deduplication - hashes documents using the FNV-1a algorithm and compares 32-bit integers,
 *    reducing comparison memory footprints from Megabytes to exactly 4 Bytes.
 * 4. Exponential Backoff Retries - integrates custom scheduling to survive brief network blackouts.
 * 5. Telemetry tracking - updates saving status and exact timestamps in zero layout shift updates.
 */
export function useAutoSave(options: UseAutoSaveOptions): UseAutoSaveResult {
  const {
    onSave,
    onSaveSuccess,
    onSaveError,
    config,
    format = "html",
    retryOptions
  } = options;

  // 1. Read configurations dynamically (strictly zero hardcoded variables)
  const isEnabled = config.enableAutoSave;
  const resolvedDelay = config.debounceTime;

  // 2. Reactive states
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);

  // 3. Persistent 32-bit integer FNV-1a hash reference (Exactly 4 bytes memory!)
  const lastSavedHashRef = useRef<number | null>(null);

  // 4. Centralized Save Transaction Handler
  const executeSave = useCallback(
    async (editor: EditorInstance | null) => {
      // Return early if auto-save features are dynamically disabled
      if (!isEnabled || !editor) {
        return;
      }

      const content = getContent(editor, format);
      if (content === null) {
        return;
      }

      // Compute FNV-1a unsigned 32-bit hash on structural string
      const contentStr = typeof content === "string" ? content : JSON.stringify(content);
      const currentHash = generateHash(contentStr);

      // Deduplication: Verify if the computed document hash differs from the stored hash
      if (currentHash === lastSavedHashRef.current) {
        // Hashes are identical: Skip write transaction and return to idle
        setStatus("idle");
        return;
      }

      setStatus("saving");

      try {
        // Safe dispatch: execute optional exponential retry loops on network errors
        if (retryOptions) {
          await withRetry(() => onSave(content), retryOptions);
        } else {
          await onSave(content);
        }

        // Success: cache numeric hash reference and update stats
        lastSavedHashRef.current = currentHash;
        setStatus("saved");
        setLastSavedAt(Date.now());

        if (onSaveSuccess) {
          onSaveSuccess();
        }
      } catch (error) {
        setStatus("error");
        if (onSaveError) {
          onSaveError(error instanceof Error ? error : new Error(String(error)));
        }
      }
    },
    [onSave, onSaveSuccess, onSaveError, format, retryOptions, isEnabled]
  );

  // 5. Stable debounced wrapper keyed on dynamic configuration timing
  const debouncedSave = useDebouncedCallback(executeSave, resolvedDelay);

  const triggerSave = useCallback(
    (editor: EditorInstance | null) => {
      if (!isEnabled) {
        return;
      }
      debouncedSave(editor);
    },
    [debouncedSave, isEnabled]
  );

  const forceSave = useCallback(
    async (editor: EditorInstance | null) => {
      if (!isEnabled) {
        return;
      }
      await executeSave(editor);
    },
    [executeSave, isEnabled]
  );

  return {
    status,
    lastSavedAt,
    triggerSave,
    forceSave
  };
}
