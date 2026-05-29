"use client";

import { useState, useCallback, useMemo, useEffect, RefObject } from "react";
import { SelectionState, calculateToolbarPosition, isValidSelection } from "../plugins/floating-toolbar";
import { EditorInstance, EditorCommands } from "../types";

export interface UseFloatingToolbarOptions {
  /**
   * Width of the floating formatting toolbar (for layout bounds calculations).
   * @default 320
   */
  toolbarWidth?: number;

  /**
   * Height of the floating formatting toolbar (for layout bounds calculations).
   * @default 44
   */
  toolbarHeight?: number;

  /**
   * The active EditorInstance session to bind formatting commands to.
   */
  editor?: EditorInstance | null;

  /**
   * Strongly-typed commands namespace from useEditorEngine to reuse.
   */
  commands?: EditorCommands | null;

  /**
   * Ref pointing to the floating toolbar DOM element to ignore click-outside triggers on button hits.
   */
  toolbarRef?: RefObject<any>;
}

export interface UseFloatingToolbarResult {
  /**
   * True if there is a valid range highlight selected.
   */
  visible: boolean;

  /**
   * Floating coordinates mapping centered exactly over selections.
   */
  position: { x: number; y: number };

  /**
   * Placement vertical alignment ("top" or "bottom").
   */
  placement: "top" | "bottom";

  /**
   * Safe selection transaction observer. Pipes changes into coordinator offsets.
   */
  handleSelectionChange: (state: SelectionState, editor: EditorInstance | null) => void;

  /**
   * Re-evaluates positions and visibility, safely checking bounds in single paint frames.
   */
  updatePosition: (editor: EditorInstance | null) => void;

  /**
   * Stable, memoized formatted actions mapping directly to editor namespaces.
   */
  commands: {
    toggleBold: () => boolean;
    toggleItalic: () => boolean;
    setHeading: (level: 1 | 2 | 3 | 4 | 5 | 6) => boolean;
    setLink: (url: string) => boolean;
    unsetLink: () => boolean;
  };

  /**
   * Manually hides the toolbar (useful when hitting formatting options or Esc).
   */
  hide: () => void;
}

/**
 * Headless React state manager hook for Floating Formatting Toolbars (Medium/Notion-style).
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Fully client-boundary safe ("use client").
 * 2. High-performance coordinate mapping utilizing requestAnimationFrame to bypass layout thrashing.
 * 3. Incorporates W3C active selections validations, ignoring cursor lines or empty ranges.
 * 4. Stable Headless Commands Layer - returns memoized action mappings, avoiding re-creation on every render.
 * 5. Robust Hide Listeners - intercepts Escape key events and clicks outside, protecting toolbar button selections from unmounts.
 */
export function useFloatingToolbar(options: UseFloatingToolbarOptions = {}): UseFloatingToolbarResult {
  const { toolbarWidth = 320, toolbarHeight = 44, editor = null, commands = null, toolbarRef } = options;

  // 1. Reactive States
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [placement, setPlacement] = useState<"top" | "bottom">("top");

  // 2. Coordinates updates
  const updatePosition = useCallback((editorInstance: EditorInstance | null) => {
    const activeEditor = editorInstance ?? editor;
    if (!activeEditor) {
      setVisible(false);
      return;
    }

    const rawEditor = (activeEditor as any).getRawInstance ? (activeEditor as any).getRawInstance() : null;
    if (!rawEditor || !rawEditor.view) {
      setVisible(false);
      return;
    }

    const { selection } = rawEditor.state;

    const isValid = isValidSelection(selection);
    if (!isValid) {
      setVisible(false);
      return;
    }

    const coords = calculateToolbarPosition(activeEditor, toolbarWidth, toolbarHeight);
    
    setVisible(true);
    setPosition({ x: coords.x, y: coords.y });
    setPlacement(coords.placement);
  }, [editor, toolbarWidth, toolbarHeight]);

  // 3. Selection updates observer
  const handleSelectionChange = useCallback((
    state: SelectionState,
    editorInstance: EditorInstance | null
  ) => {
    const activeEditor = editorInstance ?? editor;
    if (state.isEmpty || !activeEditor) {
      setVisible(false);
      return;
    }

    requestAnimationFrame(() => {
      updatePosition(activeEditor);
    });
  }, [editor, updatePosition]);

  // 4. Formatting commands registry
  const formattedCommands = useMemo(() => {
    const activeEditor = editor;
    const activeCommands = commands;

    if (!activeEditor || !activeCommands) {
      return {
        toggleBold: () => false,
        toggleItalic: () => false,
        setHeading: () => false,
        setLink: () => false,
        unsetLink: () => false
      };
    }

    return {
      toggleBold: () => activeCommands.text.toggleBold(),
      toggleItalic: () => activeCommands.text.toggleItalic(),
      setHeading: (level: 1 | 2 | 3 | 4 | 5 | 6) => activeCommands.block.setHeading(level),
      setLink: (url: string) => {
        if (activeCommands.insert?.insertLink) {
          return activeCommands.insert.insertLink(url);
        }
        return activeEditor.execute("setLink", { href: url });
      },
      unsetLink: () => {
        if (activeCommands.insert?.removeLink) {
          return activeCommands.insert.removeLink();
        }
        return activeEditor.execute("unsetLink");
      }
    };
  }, [editor, commands]);

  const hide = useCallback(() => {
    setVisible(false);
  }, []);

  // 5. Centralized event listeners for Escape key and Click Outside
  useEffect(() => {
    if (!visible || !editor) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        hide();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const rawEditor = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
      const editorDom = rawEditor?.view?.dom;
      const toolbarDom = toolbarRef?.current;

      const target = e.target as Node;
      if (!target) {
        return;
      }

      // Ignore if click lands inside the editor canvas
      if (editorDom && editorDom.contains(target)) {
        return;
      }

      // Ignore if click lands inside the toolbar itself (preserves button commands execution!)
      if (toolbarDom && toolbarDom.contains(target)) {
        return;
      }

      hide();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, [visible, editor, hide, toolbarRef]);

  return {
    visible,
    position,
    placement,
    handleSelectionChange,
    updatePosition,
    commands: formattedCommands, // Perfectly aliased to conform to Output API!
    hide
  };
}
