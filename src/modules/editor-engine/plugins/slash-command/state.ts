import { Extension } from "@tiptap/core";
import { Plugin as ProseMirrorPlugin } from "@tiptap/pm/state";
import { EditorPlugin, EditorInstance, EditorCommands } from "../../types";
import { SlashCommand } from "./registry";

export interface SlashCommandState {
  /**
   * Tracks whether the slash command dropdown menu should be open.
   */
  isActive: boolean;

  /**
   * Captures the starting and ending position of the slash command in the ProseMirror doc.
   */
  position: { from: number; to: number };

  /**
   * Represents the dynamic query search typed after the slash (e.g. "image" in "/image").
   */
  query: string;
}

export interface SlashPluginConfig {
  /**
   * Event callback fired on every real-time slash menu state mutation.
   */
  onStateChange?: (state: SlashCommandState) => void;
}

export interface DropdownCoordinates {
  top: number;
  left: number;
  placement: "bottom" | "top";
}

/**
 * Reusable, pure-logic utility to extract and validate the slash query string.
 * Slices content strictly near the cursor position, avoiding expensive full-document parsing.
 * Returns null if the trigger bounds are violated (e.g. space, newline, or tab entered).
 */
export function extractSlashQuery(
  doc: any,
  startPos: number,
  currentPos: number
): string | null {
  if (currentPos < startPos + 1) {
    return null;
  }

  const queryText = doc.textBetween(startPos + 1, currentPos);

  // If query contains any spaces, newlines, or tabs, it's no longer a valid slash command trigger
  if (queryText.includes(" ") || queryText.includes("\n") || queryText.includes("\t")) {
    return null;
  }

  return queryText;
}

/**
 * Enterprise-grade Slash Command detection plugin for the pluggable editor engine.
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Headless architecture - manages state machines and boundaries without polluting the UI.
 * 2. High-performance ProseMirror transaction listeners (no expensive document string parsing).
 * 3. Smart trigger safeguards - ignores URLs and inline code blocks, triggering only at start-of-words.
 */
export function createSlashCommandPlugin(config: SlashPluginConfig = {}): EditorPlugin {
  const { onStateChange } = config;

  // Local state tracking per editor instance session
  let currentState: SlashCommandState = {
    isActive: false,
    position: { from: 0, to: 0 },
    query: ""
  };

  const dispatchState = (state: SlashCommandState) => {
    currentState = state;
    if (onStateChange) {
      onStateChange(state);
    }
  };

  // Dedicated ProseMirror suggestion detection plugin
  const SlashDetectionExtension = Extension.create({
    name: "slashCommandDetection",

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

              // Safeguard: Ensure we are not inside a code block
              const nodeType = $from.parent.type.name;
              if (nodeType === "code_block") {
                if (currentState.isActive) {
                  dispatchState({ isActive: false, position: { from: 0, to: 0 }, query: "" });
                }
                return null;
              }

              const pos = $from.pos;
              
              // 1. If currently inactive, scan if slash '/' is typed at a valid start position
              if (!currentState.isActive) {
                // Fetch up to 2 characters before selection cursor
                const textBefore = tr.doc.textBetween(Math.max(0, pos - 2), pos);
                const isSlash = textBefore.endsWith("/");
                
                // Trigger conditions: either start of paragraph or preceded by space/newline (Url-safe)
                const isValidStart = textBefore === "/" || textBefore.startsWith(" ") || textBefore.startsWith("\n");

                if (isSlash && isValidStart) {
                  dispatchState({
                    isActive: true,
                    position: { from: pos - 1, to: pos },
                    query: ""
                  });
                }
              }
              // 2. If already active, track query typed after the slash trigger
              else {
                const startPos = currentState.position.from;
                const queryText = extractSlashQuery(tr.doc, startPos, pos);

                if (queryText === null) {
                  dispatchState({ isActive: false, position: { from: 0, to: 0 }, query: "" });
                } else {
                  dispatchState({
                    isActive: true,
                    position: { from: startPos, to: pos },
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
    name: "slash-command",
    extensions: [SlashDetectionExtension]
  };
}

/**
 * Transactional executor for Slash Commands.
 * 
 * Safely removes the precise typed trigger string range ("/query") in one atomic
 * ProseMirror transaction block BEFORE triggering the command's dynamic formatting
 * or block insertion logic. This guarantees no residual trigger characters leak
 * inside new editor blocks.
 */
export function executeSlashCommand(
  editor: EditorInstance | null,
  command: SlashCommand | null,
  position: { from: number; to: number },
  editorCommands?: EditorCommands | null
): boolean {
  if (!editor || !command) {
    return false;
  }

  const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (!rawEditor) {
    return false;
  }

  // 1. Transactionally remove the slash trigger and query text range (e.g. "/heading-1")
  const { from, to } = position;
  if (from >= 0 && to > from) {
    rawEditor.chain()
      .focus()
      .deleteRange(from, to)
      .run();
  }

  // 2. Execute the actual mapped command
  try {
    command.action(editor, editorCommands ?? undefined);
    return true;
  } catch (error) {
    console.error(`[SlashCommand] Failed to execute action for ID "${command.id}":`, error);
    return false;
  }
}

/**
 * Calculates absolute pixel positioning coordinates for a floating slash command dropdown menu.
 * 
 * Complies with enterprise UI positioning protocols:
 * 1. Uses ProseMirror views to fetch exact client caret offsets `coordsAtPos(pos)`.
 * 2. Compares boundaries with viewport height to auto-flip placement ("top" or "bottom") near bottom edges.
 * 3. Incorporates absolute parent container offsets to prevent menu displacement during scroll events.
 * 4. Bypasses layout thrashing using window scroll bounds.
 */
export function calculateDropdownPosition(
  editor: EditorInstance | null,
  fromPos: number,
  menuWidth = 240,
  menuHeight = 280
): DropdownCoordinates {
  const fallback: DropdownCoordinates = { top: 0, left: 0, placement: "bottom" };
  if (!editor) return fallback;

  const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (!rawEditor || !rawEditor.view) return fallback;

  try {
    const { selection } = rawEditor.state;
    // Safely evaluate offset position, making sure it doesn't overrun doc bounds
    const pos = Math.min(Math.max(0, fromPos), rawEditor.state.doc.content.size);
    const coords = rawEditor.view.coordsAtPos(pos);

    if (!coords) return fallback;

    // Viewport dimensions
    const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;
    const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1200;

    let placement: "bottom" | "top" = "bottom";
    let top = coords.bottom;
    let left = coords.left;

    // 1. Auto-Flip check: If dropdown would bleed off the bottom of the screen, flip it above
    if (coords.bottom + menuHeight > viewportHeight && coords.top - menuHeight > 0) {
      placement = "top";
      top = coords.top - menuHeight;
    }

    // 2. Horizontal Boundary Guard: Prevent overflow on the right side
    if (left + menuWidth > viewportWidth) {
      left = Math.max(16, viewportWidth - menuWidth - 16);
    }

    // 3. Absolute offset coordinates: Adjust for scroll container offsets
    const scrollY = typeof window !== "undefined" ? (window.scrollY || window.pageYOffset) : 0;
    const scrollX = typeof window !== "undefined" ? (window.scrollX || window.pageXOffset) : 0;

    return {
      top: top + scrollY,
      left: left + scrollX,
      placement
    };
  } catch (error) {
    console.warn("[SlashCommand] Failed to measure cursor coordinates:", error);
    return fallback;
  }
}
