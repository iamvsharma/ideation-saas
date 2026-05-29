import { EditorInstance } from "../types";

/**
 * Text formatting commands for the pluggable Editor Engine.
 * 
 * Safe for Next.js SSR since they execute purely on runtime EditorInstance calls
 * and avoid direct DOM manipulations or window context dependencies.
 */

/**
 * Toggles bold styling on the current selection.
 */
export function toggleBold(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("toggleBold");
}

/**
 * Toggles italic styling on the current selection.
 */
export function toggleItalic(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("toggleItalic");
}

/**
 * Toggles strikethrough styling on the current selection.
 */
export function toggleStrike(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("toggleStrike");
}

/**
 * Removes all marks and custom styling nodes from the selection.
 */
export function clearFormatting(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("unsetAllMarks") && editor.execute("clearNodes");
}
