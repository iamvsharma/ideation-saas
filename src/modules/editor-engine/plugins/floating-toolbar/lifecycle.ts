import { Extension } from "@tiptap/core";
import { Plugin as ProseMirrorPlugin } from "@tiptap/pm/state";
import { EditorPlugin } from "../../types";
import { SelectionState } from "./state";

export interface FloatingToolbarConfig {
  /**
   * Triggered when the highlighted selection range mutates.
   */
  onSelectionChange?: (state: SelectionState) => void;
}

/**
 * Reusable headless floating toolbar logic plugin.
 * 
 * Complies with FSD and Next.js App Router standards:
 * 1. Headless architecture - separates selection parsing from React UI rendering.
 * 2. High-performance transaction listener (avoids full-doc text queries).
 * 3. Deep caching guard - filters identical offsets and prevents re-renders during plain cursor moves.
 */
export function createFloatingToolbarPlugin(config: FloatingToolbarConfig = {}): EditorPlugin {
  const { onSelectionChange } = config;

  // Local selection cache to prevent redundant callback iterations
  let lastState: SelectionState = {
    from: 0,
    to: 0,
    isEmpty: true
  };

  const dispatchSelection = (state: SelectionState) => {
    // Optimization: Skip callback if coordinates and empty states are identical
    if (
      state.from === lastState.from &&
      state.to === lastState.to &&
      state.isEmpty === lastState.isEmpty
    ) {
      return;
    }

    lastState = state;
    if (onSelectionChange) {
      onSelectionChange(state);
    }
  };

  const SelectionTrackingExtension = Extension.create({
    name: "selectionTracking",

    addProseMirrorPlugins() {
      return [
        new ProseMirrorPlugin({
          state: {
            init() {
              return null;
            },
            apply(tr, value, oldState, newState) {
              const { selection } = tr;
              const { from, to, empty } = selection;

              // Ensure range checking is solid (from === to means no text highlighted)
              const isEmpty = empty || from === to;

              dispatchSelection({
                from,
                to,
                isEmpty
              });

              return null;
            }
          }
        })
      ];
    }
  });

  return {
    name: "floating-toolbar",
    extensions: [SelectionTrackingExtension]
  };
}
