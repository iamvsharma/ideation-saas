import { EditorInstance } from "../types";

/**
 * Block-level structure commands for the pluggable Editor Engine.
 * 
 * Manages document blocks, list formats, headings, and paragraph transitions
 * without DOM modifications or UI components.
 */

/**
 * Toggles a header block level at the current caret node.
 */
export function setHeading(editor: EditorInstance, level: 1 | 2 | 3 | 4 | 5 | 6): boolean {
  if (!editor) return false;
  return editor.execute("toggleHeading", { level });
}

/**
 * Resets the selection node to a standard paragraph block.
 */
export function setParagraph(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("setParagraph");
}

/**
 * Toggles a bullet (unordered) list block at the current selection.
 */
export function toggleBulletList(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("toggleBulletList");
}

/**
 * Toggles a numbered (ordered) list block at the current selection.
 */
export function toggleOrderedList(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("toggleOrderedList");
}

/**
 * Toggles an interactive task checklist block at the current selection.
 */
export function toggleTaskList(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("toggleTaskList");
}
