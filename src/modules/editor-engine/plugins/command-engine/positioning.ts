import { useEffect, useState } from "react";
import { EditorInstance } from "../../types";

export type CursorPosition = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export interface PanelPlacement {
  top: number;
  left: number;
  placement: "bottom" | "top" | "center";
}

export interface PositionCoordinates {
  top: number;
  left: number;
}

export type DeviceLayoutMode = "floating" | "bottom-sheet";

export function getCursorPosition(
  editor: EditorInstance | null
): CursorPosition | null {
  if (typeof window === "undefined" || !editor) {
    return null;
  }

  const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (!rawEditor || !rawEditor.view) {
    return null;
  }

  const { state, view } = rawEditor;
  const { selection } = state;

  try {
    const pos = selection.from;
    const coords = view.coordsAtPos(pos);

    if (coords) {
      const caretHeight = coords.bottom - coords.top;
      return {
        x: coords.left,
        y: coords.top,
        width: 1,
        height: caretHeight > 0 ? caretHeight : 20
      };
    }

    const domSelection = window.getSelection();
    if (domSelection && domSelection.rangeCount > 0) {
      const range = domSelection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      
      if (rect.left !== 0 || rect.top !== 0) {
        return {
          x: rect.left,
          y: rect.top,
          width: rect.width || 1,
          height: rect.height || 20
        };
      }
    }
  } catch (error) {
    console.warn("[PositionEngine] Failed to resolve exact cursor position:", error);
  }

  return null;
}

export function calculatePanelPosition(
  cursor: CursorPosition | null,
  mode: "compact" | "expanded",
  menuWidth = 240,
  menuHeight = 280,
  viewportWidth = 1200,
  viewportHeight = 800,
  scrollX = 0,
  scrollY = 0
): PanelPlacement {
  const defaultPlacement: PanelPlacement = {
    top: 100,
    left: Math.max(16, (viewportWidth - menuWidth) / 2) + scrollX,
    placement: "center"
  };

  if (mode === "expanded") {
    return {
      top: Math.max(16, (viewportHeight - menuHeight) / 2) + scrollY,
      left: Math.max(16, (viewportWidth - menuWidth) / 2) + scrollX,
      placement: "center"
    };
  }

  if (!cursor) {
    return defaultPlacement;
  }

  const VERTICAL_OFFSET = 4;
  const SCREEN_PADDING = 16;

  let top = cursor.y + cursor.height + VERTICAL_OFFSET;
  let left = cursor.x;
  let placement: "bottom" | "top" = "bottom";

  if (cursor.y + cursor.height + menuHeight > viewportHeight && cursor.y - menuHeight > 0) {
    placement = "top";
    top = cursor.y - menuHeight - VERTICAL_OFFSET;
  }

  if (left + menuWidth > viewportWidth) {
    left = Math.max(SCREEN_PADDING, viewportWidth - menuWidth - SCREEN_PADDING);
  }

  if (left < SCREEN_PADDING) {
    left = SCREEN_PADDING;
  }

  return {
    top: top + scrollY,
    left: left + scrollX,
    placement
  };
}

export function adjustPositionForOverflow(
  coords: PositionCoordinates,
  menuWidth: number,
  menuHeight: number,
  viewportWidth = 1200,
  viewportHeight = 800,
  containerRect?: { top: number; left: number; right: number; bottom: number } | null
): PositionCoordinates {
  let { top, left } = coords;
  const padding = 16;

  const minX = containerRect ? containerRect.left + padding : padding;
  const maxX = containerRect ? containerRect.right - padding : viewportWidth - padding;
  const minY = containerRect ? containerRect.top + padding : padding;
  const maxY = containerRect ? containerRect.bottom - padding : viewportHeight - padding;

  if (left + menuWidth > maxX) {
    left = maxX - menuWidth;
  }
  if (left < minX) {
    left = minX;
  }

  if (top + menuHeight > maxY) {
    top = maxY - menuHeight;
  }
  if (top < minY) {
    top = minY;
  }

  return { top, left };
}

export function useResponsiveLayout(breakpoint = 768): {
  layoutMode: DeviceLayoutMode;
  isMobile: boolean;
} {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint]);

  return {
    layoutMode: isMobile ? "bottom-sheet" : "floating",
    isMobile
  };
}
