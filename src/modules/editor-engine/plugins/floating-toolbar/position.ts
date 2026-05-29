import { EditorInstance } from "../../types";

export interface ToolbarCoordinates {
  /**
   * Absolute X coordinate relative to the window page document.
   */
  x: number;

  /**
   * Absolute Y coordinate relative to the window page document.
   */
  y: number;

  /**
   * Active vertical alignment placement ("top" or "bottom").
   */
  placement: "top" | "bottom";
}

/**
 * Calculates absolute page pixel coordinates to float a formatting toolbar exactly centered over highlights.
 * 
 * Complies with enterprise UI positioning requirements:
 * 1. Computes caret highlight boundary rect using lightweight ProseMirror coordsAtPos references.
 * 2. Auto-flips below selections if the toolbar would bleed off the top window boundary.
 * 3. Keeps toolbar margins within safe horizontal screen boundaries, preventing edge clipping.
 * 4. Incorporates window scrolls, completely eliminating positioning jumps.
 */
export function calculateToolbarPosition(
  editor: EditorInstance | null,
  toolbarWidth = 320,
  toolbarHeight = 44
): ToolbarCoordinates {
  const fallback: ToolbarCoordinates = { x: 0, y: 0, placement: "top" };
  if (!editor) {
    return fallback;
  }

  const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (!rawEditor || !rawEditor.view) {
    return fallback;
  }

  try {
    const { selection } = rawEditor.state;
    const { from, to } = selection;

    // 1. Get the boundary coordinates of the selection endpoints
    const startCoords = rawEditor.view.coordsAtPos(from);
    const endCoords = rawEditor.view.coordsAtPos(to);

    if (!startCoords || !endCoords) {
      return fallback;
    }

    // Determine the bounding box enclosing the selected text
    const left = Math.min(startCoords.left, endCoords.left);
    const right = Math.max(startCoords.right, endCoords.right);
    const top = Math.min(startCoords.top, endCoords.top);
    const bottom = Math.max(startCoords.bottom, endCoords.bottom);

    // 2. Viewport dimensions
    const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;
    const viewportWidth = typeof window !== "undefined" ? window.innerWidth : 1200;

    let placement: "top" | "bottom" = "top";
    // Centered horizontal coordinate relative to selection text
    let x = left + (right - left) / 2 - toolbarWidth / 2;
    // Default 10px spacing above selection boundary
    let y = top - toolbarHeight - 10;

    // 3. Boundaries and Overflows
    // A. Vertical Check: if top margin overflows, place below selection instead
    if (y < 10) {
      placement = "bottom";
      y = bottom + 10;
    }

    // B. Horizontal Margins Check: Keep inside page margins with a 16px padding safe-zone
    if (x < 16) {
      x = 16;
    } else if (x + toolbarWidth > viewportWidth - 16) {
      x = Math.max(16, viewportWidth - toolbarWidth - 16);
    }

    // C. Scroll mappings: adjust coords relative to absolute document positioning
    const scrollY = typeof window !== "undefined" ? (window.scrollY || window.pageYOffset) : 0;
    const scrollX = typeof window !== "undefined" ? (window.scrollX || window.pageXOffset) : 0;

    return {
      x: x + scrollX,
      y: y + scrollY,
      placement
    };
  } catch (error) {
    console.warn("[FloatingToolbar] Position mapping calculated fallback due to range error:", error);
    return fallback;
  }
}
