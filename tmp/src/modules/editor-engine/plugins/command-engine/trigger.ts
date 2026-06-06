import { Extension } from "@tiptap/core";
import { Plugin as ProseMirrorPlugin } from "@tiptap/pm/state";
import { EditorPlugin, EditorInstance } from "../../types";
import { filterCommands } from "./filter";
import { getDefaultCommands } from "./registry";
import { commandEngineStore } from "./store";

export type TriggerCharacter = "/" | "+";

export interface TriggerState {
  trigger: TriggerCharacter | null;
  position: { from: number; to: number };
  isActive: boolean;
  query: string;
}

export interface TriggerPluginConfig {
  triggers?: TriggerCharacter[];
  onStateChange?: (state: TriggerState) => void;
}

export function extractTriggerQuery(
  doc: any,
  startPos: number,
  currentPos: number
): string | null {
  if (currentPos < startPos + 1) {
    return null;
  }

  const docSize = doc.content.size;
  if (currentPos > docSize || startPos < 0) {
    return null;
  }

  const queryText = doc.textBetween(startPos + 1, currentPos);

  if (queryText.includes(" ") || queryText.includes("\n") || queryText.includes("\t")) {
    return null;
  }

  return queryText;
}

export function extractQuery(
  editor: EditorInstance | null,
  triggerPos: { from: number; to: number }
): { query: string } | null {
  if (!editor) {
    return null;
  }

  const rawEditor = (editor as any).getRawInstance 
    ? (editor as any).getRawInstance() 
    : editor;

  if (!rawEditor || !rawEditor.state) {
    return null;
  }

  try {
    const { doc, selection } = rawEditor.state;
    const currentCursorPos = selection.$from.pos;
    const triggerStartPos = triggerPos.from;

    if (currentCursorPos < triggerStartPos + 1) {
      return null;
    }

    const docSize = doc.content.size;
    if (currentCursorPos > docSize || triggerStartPos < 0) {
      return null;
    }

    const queryText = doc.textBetween(triggerStartPos + 1, currentCursorPos);

    if (queryText.includes(" ") || queryText.includes("\n") || queryText.includes("\t")) {
      return null;
    }

    const isValidQueryFormat = /^[a-zA-Z0-9_-]*$/.test(queryText);
    if (!isValidQueryFormat) {
      return null;
    }

    return {
      query: queryText
    };
  } catch (error) {
    console.warn("[CommandEngineQuery] Failed to extract query:", error);
    return null;
  }
}

export function isValidContext(editor: EditorInstance | null): boolean {
  if (!editor) {
    return false;
  }

  const rawEditor = (editor as any).getRawInstance 
    ? (editor as any).getRawInstance() 
    : editor;

  if (!rawEditor || !rawEditor.state) {
    return false;
  }

  const { selection } = rawEditor.state;
  const { $from } = selection;

  if (!selection.empty) {
    return false;
  }

  const parentNode = $from.parent;
  const nodeType = parentNode.type.name;

  if (
    nodeType === "code_block" || 
    nodeType === "table" || 
    nodeType === "table_cell" || 
    nodeType === "table_header"
  ) {
    return false;
  }

  const parentOffset = $from.parentOffset;
  const isBlockEmpty = parentNode.content.size === 0;
  const textBeforeCursor = parentNode.textContent.slice(0, parentOffset);

  const isAtStartOfBlock = 
    parentOffset === 0 || 
    textBeforeCursor === "" || 
    textBeforeCursor === "+" || 
    textBeforeCursor === "/";

  return isBlockEmpty || isAtStartOfBlock;
}

export function createTriggerPlugin(config: TriggerPluginConfig = {}): EditorPlugin {
  const { triggers = ["/", "+"], onStateChange } = config;

  let currentState: TriggerState = {
    trigger: null,
    position: { from: 0, to: 0 },
    isActive: false,
    query: ""
  };

  const dispatchState = (state: TriggerState) => {
    currentState = state;
    
    // Sync with UI-Agnostic Headless Command Store
    try {
      const allCommands = getDefaultCommands();
      const filtered = state.trigger 
        ? filterCommands(state.query, allCommands, state.trigger as "/" | "+") 
        : [];
      
      commandEngineStore.setState({
        trigger: state.trigger as "/" | "+" | null,
        query: state.query,
        items: filtered,
        isOpen: state.isActive,
        position: state.isActive ? { x: 0, y: 0 } : null
      });
    } catch (err) {
      console.error("[CommandEngine] Failed to sync trigger state to store:", err);
    }

    if (onStateChange) {
      onStateChange(state);
    }
  };

  const TriggerDetectionExtension = Extension.create({
    name: "commandEngineTriggerDetection",

    addProseMirrorPlugins() {
      return [
        new ProseMirrorPlugin({
          state: {
            init() {
              return null;
            },
            apply(tr, value, oldState, newState) {
              const { selection } = tr;
              const { $from } = selection;

              const nodeType = $from.parent.type.name;
              if (nodeType === "code_block") {
                if (currentState.isActive) {
                  dispatchState({ trigger: null, position: { from: 0, to: 0 }, isActive: false, query: "" });
                }
                return null;
              }

              const pos = $from.pos;

              if (!currentState.isActive) {
                const textBefore = tr.doc.textBetween(Math.max(0, pos - 2), pos);
                const matchedTrigger = triggers.find((t) => textBefore.endsWith(t));

                if (matchedTrigger) {
                  const isValidStart = textBefore === matchedTrigger || 
                                       textBefore.startsWith(" ") || 
                                       textBefore.startsWith("\n");

                  if (isValidStart) {
                    dispatchState({
                      trigger: matchedTrigger,
                      position: { from: pos - 1, to: pos },
                      isActive: true,
                      query: ""
                    });
                  }
                }
              }
              else {
                const startPos = currentState.position.from;
                const activeTrigger = currentState.trigger;

                if (pos < startPos || pos > startPos + 50) {
                  dispatchState({ trigger: null, position: { from: 0, to: 0 }, isActive: false, query: "" });
                  return null;
                }

                const triggerCharInDoc = tr.doc.textBetween(startPos, startPos + 1);
                if (triggerCharInDoc !== activeTrigger) {
                  dispatchState({ trigger: null, position: { from: 0, to: 0 }, isActive: false, query: "" });
                  return null;
                }

                const queryText = extractTriggerQuery(tr.doc, startPos, pos);

                if (queryText === null) {
                  dispatchState({ trigger: null, position: { from: 0, to: 0 }, isActive: false, query: "" });
                } else {
                  dispatchState({
                    trigger: activeTrigger,
                    position: { from: startPos, to: pos },
                    isActive: true,
                    query: queryText
                  });
                }
              }

              return null;
            }
          }
        })
      ];
    }
  });

  return {
    name: "command-engine-trigger",
    extensions: [TriggerDetectionExtension],
    
    onInit: (editor) => {
      try {
        console.log(`[CommandEngine] Initializing command trigger engine lifecycle observer for triggers: ${triggers.join(", ")}`);
        commandEngineStore.setEditor(editor);
      } catch (err) {
        console.error("[CommandEngine] Failed during onInit lifecycle integration:", err);
      }
    },

    onUpdate: (editor) => {
      try {
        // High-frequency update cycles are kept lightweight.
        // Heavy DOM query offsets or collision calculations are skipped unless trigger menu is active,
        // avoiding render blocking/layout thrashing during fast key input loops.
        if (currentState.isActive) {
          const rawEditor = (editor as any).getRawInstance 
            ? (editor as any).getRawInstance() 
            : editor;
          if (rawEditor && rawEditor.state) {
            const { selection } = rawEditor.state;
            const { $from } = selection;
            if ($from.parent.type.name === "code_block") {
              dispatchState({ trigger: null, position: { from: 0, to: 0 }, isActive: false, query: "" });
            }
          }
        }
      } catch (err) {
        console.error("[CommandEngine] Failed during onUpdate lifecycle transaction:", err);
      }
    },

    onDestroy: (editor) => {
      try {
        console.log("[CommandEngine] Tearing down trigger listeners and cleaning memory states to prevent memory leaks.");
        commandEngineStore.setEditor(null);
        dispatchState({
          trigger: null,
          position: { from: 0, to: 0 },
          isActive: false,
          query: ""
        });
      } catch (err) {
        console.error("[CommandEngine] Failed during onDestroy lifecycle cleanup:", err);
      }
    }
  };
}
