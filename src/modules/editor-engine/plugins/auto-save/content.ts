import { EditorInstance, EditorJSONContent } from "../../types";

export type SaveFormat = "html" | "json";

export type SaveContent = string | EditorJSONContent;

/**
 * Headless content extraction utility for saving active editor documents.
 * 
 * Complies with enterprise content-abstraction specifications:
 * 1. Supports standard HTML strings (ideal for static caching and SEO indexing).
 * 2. Supports structured JSON trees (ideal for rich AST document stores).
 * 3. Incorporates try-catch safety barriers, falling back to empty states instead of crashing processes.
 */
export function getContent(editor: EditorInstance | null, format: SaveFormat = "html"): SaveContent | null {
  if (!editor) {
    return null;
  }

  if (format === "json") {
    try {
      return editor.getJSON();
    } catch (error) {
      console.warn("[AutoSave] JSON compilation failed, returning empty document schema:", error);
      return { type: "doc", content: [] };
    }
  }

  // Default fallback to standard HTML compilation
  try {
    return editor.getHTML();
  } catch (error) {
    console.warn("[AutoSave] HTML compilation failed, returning blank content:", error);
    return "";
  }
}
