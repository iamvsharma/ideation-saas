"use client";

import { useEffect, useState } from "react";
import { EditorInstance } from "../types";

/**
 * Interface representing the exposed reactive attributes of an active editor session.
 */
export interface EditorSessionState {
  isEmpty: boolean;
  isFocused: boolean;
  isEditable: boolean;
  characterCount: number;
  wordCount: number;
}

/**
 * Subscribes to the reactive state of the EditorInstance.
 * 
 * Uses a selective observer mapping function to only trigger React re-renders
 * when the specific target property slice undergoes mutation.
 */
export function useEditorState<T = EditorSessionState>(
  editor: EditorInstance | null,
  selector?: (state: EditorSessionState) => T
): T | null {
  const getObservedState = (target: EditorInstance | null): EditorSessionState => {
    if (!target) {
      return {
        isEmpty: true,
        isFocused: false,
        isEditable: false,
        characterCount: 0,
        wordCount: 0
      };
    }
    return {
      isEmpty: target.isEmpty,
      isFocused: target.isFocused,
      isEditable: target.isEditable,
      characterCount: target.characterCount,
      wordCount: target.wordCount
    };
  };

  const [state, setState] = useState<T | null>(() => {
    if (!editor) return null;
    const initialStats = getObservedState(editor);
    return selector ? selector(initialStats) : (initialStats as unknown as T);
  });

  useEffect(() => {
    if (!editor) return;

    // Retrieve native platform transaction listener if available
    const rawInstance = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
    if (!rawInstance) return;

    const handleUpdate = () => {
      const stats = getObservedState(editor);
      const mappedStats = selector ? selector(stats) : (stats as unknown as T);
      setState(mappedStats);
    };

    if (typeof rawInstance.on === "function") {
      rawInstance.on("transaction", handleUpdate);
      rawInstance.on("selectionUpdate", handleUpdate);
    }

    return () => {
      if (rawInstance && typeof rawInstance.off === "function") {
        rawInstance.off("transaction", handleUpdate);
        rawInstance.off("selectionUpdate", handleUpdate);
      }
    };
  }, [editor, selector]);

  return state;
}
