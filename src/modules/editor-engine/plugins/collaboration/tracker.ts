import { Extension } from "@tiptap/core";
import { EditorPlugin } from "../../types";

export interface LocalUpdate {
  /**
   * The structural HTML editor content string prepared for broadcasting.
   */
  content: string;

  /**
   * Millisecond epoch timestamp representing when the local mutation occurred.
   */
  timestamp: number;
}

export interface CollabTrackerConfig {
  /**
   * Toggles whether multiplayer local change tracking is active.
   */
  enableTracking: boolean;

  /**
   * Throttling interval in milliseconds before broadcasting local edits.
   * Batches rapid key strokes to protect networks from packets overload.
   * @default 150
   */
  throttleTime?: number;

  /**
   * Event fired when a compiled local update is throttled and prepared.
   * Connects headlessly to the multiplayer socket dispatcher.
   */
  onLocalUpdate?: (update: LocalUpdate) => void;
}

/**
 * Pure, trailing-edge throttle utility.
 * Guarantees that the first edit resolves immediately, intermediate edits are batched, 
 * and the final keystroke trailing edit is always successfully dispatched.
 */
export function throttle<T extends (...args: any[]) => void>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let lastFunc: ReturnType<typeof setTimeout> | null = null;
  let lastRan: number | null = null;

  return function (...args: Parameters<T>) {
    if (lastRan === null) {
      fn(...args);
      lastRan = Date.now();
    } else {
      if (lastFunc) {
        clearTimeout(lastFunc);
      }
      const timeSinceLastRun = Date.now() - lastRan;
      if (timeSinceLastRun >= limit) {
        fn(...args);
        lastRan = Date.now();
      } else {
        lastFunc = setTimeout(() => {
          fn(...args);
          lastRan = Date.now();
        }, limit - timeSinceLastRun);
      }
    }
  };
}

/**
 * Reusable Pluggable Local Changes Sync Tracker.
 * 
 * Complies with FSD and Next.js App Router standards:
 * 1. Headless Architecture - no network calls or visual elements inside the tracker core.
 * 2. High-Performance Transaction Filters - relies on ProseMirror's docChanged flag to avoid firing on cursor moves.
 * 3. Trailing-Edge Throttling - batches edits into smooth updates packets.
 */
export function createCollabTrackerPlugin(config: CollabTrackerConfig): EditorPlugin {
  const { enableTracking, throttleTime = 150, onLocalUpdate } = config;

  // Local document state cache
  let lastContentHash: string | null = null;

  // Stable, batched callback dispatcher
  const dispatchUpdate = throttle((editorInstance: any) => {
    if (!enableTracking || !editorInstance) {
      return;
    }

    try {
      const content = editorInstance.getHTML();
      
      // Simple string comparison deduplication
      if (content === lastContentHash) {
        return;
      }
      lastContentHash = content;

      if (onLocalUpdate) {
        onLocalUpdate({
          content,
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.warn("[CollabTracker] Failed to extract local changes:", error);
    }
  }, throttleTime);

  const CollabTrackerExtension = Extension.create({
    name: "collabTrackerTrigger",

    onUpdate({ transaction, editor }) {
      if (!enableTracking) {
        return;
      }

      // 1. O(1) Check: Bypass trigger if transaction didn't mutate the document structure
      if (!transaction || !transaction.docChanged) {
        return;
      }

      // 2. Schedule throttled broadcast
      dispatchUpdate(editor);
    }
  });

  return {
    name: "collaboration-tracker",
    extensions: [CollabTrackerExtension]
  };
}
