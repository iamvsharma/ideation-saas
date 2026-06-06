import { EditorInstance } from "../types";

/**
 * Media and structural insertion commands for the pluggable Editor Engine.
 * 
 * Completely decoupled from specific React DOM layers, allowing headless usage
 * inside dashboard canvases, action bars, or Venture Studio sidebars.
 */

/**
 * Inserts a hyperlink on the active text selection.
 */
export function insertLink(editor: EditorInstance, url: string): boolean {
  if (!editor || !url) return false;
  return editor.execute("setLink", { href: url });
}

/**
 * Removes active link styles from the selected block.
 */
export function removeLink(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("unsetLink");
}

/**
 * Embeds an image node into the document schema.
 */
export function insertImage(
  editor: EditorInstance, 
  src: string, 
  alt?: string, 
  title?: string, 
  caption?: string
): boolean {
  if (!editor || !src) return false;
  return editor.execute("setImage", { src, alt, title, caption });
}

/**
 * Inserts a visual divider line break into the editor canvas.
 */
export function insertHorizontalRule(editor: EditorInstance): boolean {
  if (!editor) return false;
  return editor.execute("setHorizontalRule");
}

/**
 * Inserts the appropriate list block type (bullet, ordered, or task checklist) at the current selection.
 */
export function insertList(editor: EditorInstance, type: "bullet" | "ordered" | "task"): boolean {
  if (!editor || !type) return false;
  
  switch (type) {
    case "bullet":
      return editor.execute("toggleBulletList");
    case "ordered":
      return editor.execute("toggleOrderedList");
    case "task":
      return editor.execute("toggleTaskList");
    default:
      console.warn(`Unknown list type [${type}] passed to insertList.`);
      return false;
  }
}
