"use client";

import { useState, useCallback, useMemo } from "react";
import { SlashCommand, SlashCommandState, SlashCommandRegistry, DEFAULT_SLASH_COMMANDS, executeSlashCommand, calculateDropdownPosition } from "../plugins/slash-command";
import { EditorInstance, EditorCommands } from "../types";

export interface UseSlashCommandOptions {
  /**
   * Custom command list to override default core block commands.
   */
  commands?: SlashCommand[];

  /**
   * Pre-instantiated custom registry.
   */
  registry?: SlashCommandRegistry;
}

export interface UseSlashCommandResult {
  /**
   * The reactive slash dropdown state.
   */
  isOpen: boolean;

  /**
   * The index of the currently highlighted command item (for keyboard navigation).
   */
  activeIndex: number;

  /**
   * The filtered list of active commands based on user query inputs.
   */
  items: SlashCommand[];

  /**
   * Active caret and document offsets captured at the start trigger position.
   */
  position: { from: number; to: number };

  /**
   * Safe event listener callback to wire directly into createSlashCommandPlugin onStateChange.
   */
  handleStateChange: (state: SlashCommandState) => void;

  /**
   * Increments the highlighting active index (wraps around circularly).
   */
  moveDown: () => void;

  /**
   * Decrements the highlighting active index (wraps around circularly).
   */
  moveUp: () => void;

  /**
   * Manually resets the state (closes the dropdown menu).
   */
  reset: () => void;

  /**
   * Safely deletes the slash trigger range ("/query"), executes the selected action,
   * and resets dropdown states.
   */
  executeCommand: (
    editor: EditorInstance | null,
    command: SlashCommand,
    editorCommands?: EditorCommands | null
  ) => boolean;

  /**
   * Calculates dynamic pixel positioning styles to align the floating menu at the caret.
   */
  getDropdownStyles: (
    editor: EditorInstance | null,
    menuWidth?: number,
    menuHeight?: number
  ) => React.CSSProperties;

  /**
   * Headless keyboard event interceptor.
   * Intercepts ArrowUp, ArrowDown, Enter, and Escape, returning true if handled.
   */
  handleKeyDown: (
    e: any,
    editor: EditorInstance | null,
    commands?: EditorCommands | null
  ) => boolean;

  /**
   * ARIA parent attributes to spread on the `<ul>` or container list element.
   */
  ariaProps: {
    role: string;
    "aria-label": string;
    "aria-activedescendant": string | undefined;
  };

  /**
   * ARIA child attributes to spread on each dynamic option `<li>` element.
   */
  getOptionProps: (index: number) => {
    id: string;
    role: string;
    "aria-selected": boolean;
  };
}

/**
 * React state manager hook for Slash Command Dropdown menus.
 * 
 * Complies with Next.js App Router, FSD, and W3C ARIA accessibility standards:
 * 1. Fully client-boundary safe ("use client").
 * 2. Circular keyboard list navigation supporting ArrowUp, ArrowDown, Escape, and Enter.
 * 3. 100% accessible via standard listbox role activedescendant bindings.
 * 4. Atomic transactional execution - automatically wipes typed "/command" chars before mounting nodes.
 * 5. Layout-safe floating positioning - aligns dropdown dynamically to caret selection coordinates.
 */
export function useSlashCommand(options: UseSlashCommandOptions = {}): UseSlashCommandResult {
  // 1. Initialize stable registry based on configurations
  const registry = useMemo(() => {
    if (options.registry) return options.registry;
    return new SlashCommandRegistry(options.commands ?? DEFAULT_SLASH_COMMANDS);
  }, [options.registry, options.commands]);

  // 2. Local reactive states
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [position, setPosition] = useState({ from: 0, to: 0 });

  // 3. Dynamic filter matching using fuzzy search index
  const items = useMemo(() => {
    if (!isOpen) return [];
    return registry.search(query);
  }, [isOpen, registry, query]);

  // 4. Stable callback listener to sync with headless transaction detections
  const handleStateChange = useCallback((state: SlashCommandState) => {
    setIsOpen(state.isActive);
    setPosition(state.position);
    setQuery(state.query);
    setActiveIndex(0);
  }, []);

  // 5. Circular Keyboard navigation helpers
  const moveDown = useCallback(() => {
    setActiveIndex((prev) => (items.length === 0 ? 0 : (prev + 1) % items.length));
  }, [items.length]);

  const moveUp = useCallback(() => {
    setActiveIndex((prev) => (items.length === 0 ? 0 : (prev - 1 + items.length) % items.length));
  }, [items.length]);

  const reset = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(0);
    setQuery("");
    setPosition({ from: 0, to: 0 });
  }, []);

  // 6. Safe, transactional command execution handler
  const executeCommand = useCallback((
    editor: EditorInstance | null,
    command: SlashCommand,
    editorCommands?: EditorCommands | null
  ): boolean => {
    const success = executeSlashCommand(editor, command, position, editorCommands);
    if (success) {
      reset();
    }
    return success;
  }, [position, reset]);

  // 7. Dynamic floating pixel coordinate styles generator
  const getDropdownStyles = useCallback((
    editorInstance: EditorInstance | null,
    menuWidth = 240,
    menuHeight = 280
  ): React.CSSProperties => {
    if (!isOpen || !editorInstance) {
      return { display: "none" };
    }
    const coords = calculateDropdownPosition(editorInstance, position.from, menuWidth, menuHeight);
    return {
      position: "absolute" as const,
      top: `${coords.top}px`,
      left: `${coords.left}px`,
      zIndex: 9999,
      display: "block"
    };
  }, [isOpen, position.from]);

  // 8. Headless keyboard handler intercepting list control keys
  const handleKeyDown = useCallback((
    e: any,
    editor: EditorInstance | null,
    editorCommands?: EditorCommands | null
  ): boolean => {
    if (!isOpen || items.length === 0) {
      return false;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        moveDown();
        return true;
      case "ArrowUp":
        e.preventDefault();
        moveUp();
        return true;
      case "Escape":
        e.preventDefault();
        reset();
        return true;
      case "Enter":
        e.preventDefault();
        const selectedItem = items[activeIndex];
        if (selectedItem && editor) {
          executeCommand(editor, selectedItem, editorCommands);
        }
        return true;
      default:
        return false;
    }
  }, [isOpen, items, activeIndex, moveDown, moveUp, executeCommand]);

  // 9. ARIA accessibility bindings compiling with screen readers
  const ariaProps = useMemo(() => ({
    role: "listbox",
    "aria-label": "Slash Command Suggestions",
    "aria-activedescendant": isOpen && items[activeIndex] ? `slash-opt-${items[activeIndex].id}` : undefined
  }), [isOpen, items, activeIndex]);

  const getOptionProps = useCallback((index: number) => ({
    id: `slash-opt-${items[index]?.id ?? index}`,
    role: "option",
    "aria-selected": index === activeIndex
  }), [items, activeIndex]);

  return {
    isOpen,
    activeIndex,
    items,
    position,
    handleStateChange,
    moveDown,
    moveUp,
    reset,
    executeCommand,
    getDropdownStyles,
    handleKeyDown,
    ariaProps,
    getOptionProps
  };
}
