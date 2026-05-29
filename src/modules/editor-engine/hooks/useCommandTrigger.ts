"use client";

import { useState, useCallback, useRef, useMemo } from "react";
import { 
  TriggerState, 
  TriggerCharacter, 
  PlusCommand, 
  calculateDropdownPosition, 
  executePlusCommand,
  removeTriggerText,
  insertImageBlock,
  insertEmbedBlock,
  postExecutionHandler,
  CommandModalType
} from "../plugins";
import { EditorInstance } from "../types";

export type PanelMode = "compact" | "expanded";

export interface ActiveModalState {
  type: CommandModalType;
  command: PlusCommand;
  position: { from: number; to: number };
}

export interface UseCommandTriggerResult {
  /**
   * True if a valid trigger menu dropdown should be visible.
   */
  isActive: boolean;

  /**
   * The active trigger character detected ('+' or '/').
   */
  trigger: TriggerCharacter | null;

  /**
   * The dynamic query search text typed after the trigger character.
   */
  query: string;

  /**
   * Returns the cached starting and ending cursor indices inside a React ref.
   * Prevents excessive re-renders during micro-keystroke transitions.
   */
  position: { from: number; to: number };

  /**
   * The highlighted item index for keyboard selection list navigation.
   */
  activeIndex: number;

  /**
   * Explicitly updates the highlighted list index. Supports complete keyboard-and-mouse parity.
   */
  setActiveIndex: (index: number) => void;

  /**
   * Mapped UI panel view layout modes (compact inline vs full categorized).
   */
  mode: PanelMode;

  /**
   * Manual setter to swap active panel view layouts.
   */
  setMode: (mode: PanelMode) => void;

  /**
   * Toggles panel view layouts between compact and expanded.
   */
  toggleMode: () => void;

  /**
   * Updates state variables in real-time when the ProseMirror engine captures updates.
   */
  handleStateChange: (state: TriggerState) => void;

  /**
   * Increments the highlighted active index circularly.
   */
  moveDown: (maxItems: number) => void;

  /**
   * Decrements the highlighted active index circularly.
   */
  moveUp: (maxItems: number) => void;

  /**
   * Resets trigger state instantly, closing the dropdown menu.
   */
  reset: () => void;

  /**
   * Safely deletes trigger characters ("+query") and inserts the new block layout node.
   */
  executeCommand: (
    editor: EditorInstance | null,
    command: PlusCommand
  ) => Promise<boolean>;

  /**
   * Compiles dynamic pixel positioning styles to position floating menus at the caret coordinate.
   */
  getDropdownStyles: (
    editor: EditorInstance | null,
    menuWidth?: number,
    menuHeight?: number
  ) => React.CSSProperties;

  /**
   * Keyboard listener to intercept list controls (ArrowDown, ArrowUp, Escape, Enter).
   * Returns true if the key event was intercepted and consumed.
   */
  handleKeyDown: (
    e: any,
    editor: EditorInstance | null,
    items: PlusCommand[]
  ) => boolean;

  /**
   * W3C ARIA accessibility attributes to spread on the `<ul>` or panel container listbox.
   */
  ariaProps: {
    role: string;
    "aria-label": string;
    "aria-activedescendant": string | undefined;
  };

  /**
   * W3C ARIA accessibility attributes to spread on each dynamic option `<li>` or list element.
   */
  getOptionProps: (index: number, items: PlusCommand[]) => {
    id: string;
    role: string;
    "aria-selected": boolean;
  };

  /**
   * Hover synchronizer. Sets the highlighted activeIndex when the user hovers over an option.
   * Ensures complete keyboard-and-mouse parity.
   */
  handleOptionMouseEnter: (index: number) => void;

  /**
   * Mousedown handler. Intercepts standard browser focus shifting (blurring) and executes the block node command.
   * This preserves active text editor canvas focus cleanly.
   */
  handleOptionMouseDown: (
    e: any,
    editor: EditorInstance | null,
    command: PlusCommand
  ) => void;

  /**
   * --- TASK 7.1: Advanced Modal Properties ---
   * Contains details of the active modal popup target if intercepted.
   */
  activeModal: ActiveModalState | null;

  /**
   * Resets the active modal popup, dismissing overlay interactions.
   */
  closeModal: () => void;

  /**
   * Transactionally submits custom user inputs (e.g. upload images or validated urls),
   * inserting block content, resetting caret focus positions, and cleaning triggers.
   */
  submitModal: (data: any, editor: EditorInstance | null) => Promise<boolean>;
}

/**
 * Enterprise state coordinator hook for "+" and "/" trigger command dropdowns.
 * Now extended to support asynchronous custom modal dialog inputs (+ Command Modal Actions).
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Client-safe Execution ("use client") - isolates reactive states to clients.
 * 2. Position tracking via Refs - stores coordinate offsets inside positionRef to avoid layout thrashing.
 * 3. Modal Dialog Interception - intercepts command runs and prompts dialog screens when needed.
 * 4. Keyboard Navigation - circular ArrowUp/ArrowDown transitions and transactional Enter executions.
 * 5. Mouse Parity - intercepts mousedown events to prevent premature editor blurs.
 * 6. W3C ARIA Accessible Compliance - spreads activedescendant listbox roles natively.
 */
export function useCommandTrigger(): UseCommandTriggerResult {
  // 1. Core reactive states
  const [isActive, setIsActive] = useState(false);
  const [trigger, setTrigger] = useState<TriggerCharacter | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState<PanelMode>("compact");

  // --- TASK 7.1: Modal Flow States ---
  const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);

  // 2. Position tracking Ref to prevent layout-thrashing renders
  const positionRef = useRef({ from: 0, to: 0 });

  // 3. Coordinate changes handler
  const handleStateChange = useCallback((newState: TriggerState) => {
    positionRef.current = newState.position;
    
    setIsActive(newState.isActive);
    setTrigger(newState.trigger);
    setQuery(newState.query);
    setActiveIndex(0);

    // Auto-Transition Rule: Open expanded panel when "+" trigger is typed first on an empty query
    if (newState.isActive && newState.trigger === "+" && newState.query === "") {
      setMode("expanded");
    } else {
      setMode("compact");
    }
  }, []);

  // 4. Mode Toggler
  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === "compact" ? "expanded" : "compact"));
  }, []);

  // 5. Circular Keyboard navigations
  const moveDown = useCallback((maxItems: number) => {
    setActiveIndex((prev) => (maxItems === 0 ? 0 : (prev + 1) % maxItems));
  }, []);

  const moveUp = useCallback((maxItems: number) => {
    setActiveIndex((prev) => (maxItems === 0 ? 0 : (prev - 1 + maxItems) % maxItems));
  }, []);

  const reset = useCallback(() => {
    setIsActive(false);
    setTrigger(null);
    setQuery("");
    setActiveIndex(0);
    setMode("compact");
    positionRef.current = { from: 0, to: 0 };
  }, []);

  // 6. Transactional block insertion execution with modal interception capability
  const executeCommand = useCallback(async (
    editor: EditorInstance | null,
    command: PlusCommand
  ): Promise<boolean> => {
    if (command.actionType === "modal" && command.modal) {
      // 1. Intercept execution and launch custom input dialog flows instead!
      setActiveModal({
        type: command.modal.type,
        command,
        position: { ...positionRef.current }
      });
      // 2. Hide suggestions panel while keeping trigger metadata intact
      setIsActive(false);
      return true;
    }

    // Direct insertion flow
    const success = await executePlusCommand(editor, command, positionRef.current);
    if (success) {
      reset();
    }
    return success;
  }, [reset]);

  // --- TASK 7.1: Modal Flow Submissions & Resets ---
  const closeModal = useCallback(() => {
    setActiveModal(null);
    reset();
  }, [reset]);

  const submitModal = useCallback(async (
    data: any,
    editor: EditorInstance | null
  ): Promise<boolean> => {
    if (!activeModal || !editor) {
      return false;
    }

    const { command, position } = activeModal;

    // 1. Transactionally remove trigger text range ("+query")
    removeTriggerText(editor, position);

    // 2. Run custom insertion routines depending on the modal type
    try {
      if (command.modal?.type === "image-upload") {
        insertImageBlock(editor, data.src, data.alt || "Uploaded Image", data.title);
      } else if (command.modal?.type === "embed-url") {
        if (command.id === "embed-youtube") {
          try {
            editor.execute("setYoutubeVideo", { src: data.url });
          } catch {
            insertEmbedBlock(editor, `<iframe src="${data.url}" style="width: 100%; height: 360px; border: 0; border-radius: 8px;" title="YouTube Embed" allowfullscreen></iframe>`);
          }
        } else {
          insertEmbedBlock(editor, `<iframe src="${data.url}" style="width: 100%; height: 320px; border: 0; border-radius: 8px;" loading="lazy"></iframe>`);
        }
      } else {
        // Direct Action fallback
        await Promise.resolve(command.action(editor));
      }

      // 3. Coordinate post-execution focus restoration and screen scroll transitions
      postExecutionHandler(editor, {
        cursorOffset: "next",
        scrollIntoView: true
      });

      // 4. Reset modal overlays & triggers safely
      setActiveModal(null);
      reset();
      return true;
    } catch (err) {
      console.error("[CommandTrigger] Modal onSubmit transactional insert failed:", err);
      setActiveModal(null);
      reset();
      return false;
    }
  }, [activeModal, reset]);

  // 7. Dynamic absolute caret alignment styles generator
  const getDropdownStyles = useCallback((
    editorInstance: EditorInstance | null,
    menuWidth = 240,
    menuHeight = 280
  ): React.CSSProperties => {
    if (!isActive || !editorInstance) {
      return { display: "none" };
    }

    const positionOffset = positionRef.current.from;
    const coords = calculateDropdownPosition(editorInstance, positionOffset, menuWidth, menuHeight);
    
    return {
      position: "absolute" as const,
      top: `${coords.top}px`,
      left: `${coords.left}px`,
      zIndex: 9999,
      display: "block"
    };
  }, [isActive]);

  // 8. Keyboard events interceptor (ArrowUp, ArrowDown, Escape, Enter, Shortcut Mode toggle)
  const handleKeyDown = useCallback((
    e: any,
    editor: EditorInstance | null,
    items: PlusCommand[]
  ): boolean => {
    if (!isActive) {
      return false;
    }

    // Rule 1: Shift + "+" toggles layout mode dynamically
    if (e.shiftKey && e.key === "+") {
      e.preventDefault();
      toggleMode();
      return true;
    }

    const maxItems = items.length;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        moveDown(maxItems);
        return true;
      case "ArrowUp":
        e.preventDefault();
        moveUp(maxItems);
        return true;
      case "Escape":
        e.preventDefault();
        reset();
        return true;
      case "Enter":
        e.preventDefault();
        const selectedItem = items[activeIndex];
        if (selectedItem && editor) {
          executeCommand(editor, selectedItem);
        }
        return true;
      default:
        return false;
    }
  }, [isActive, activeIndex, moveDown, moveUp, reset, toggleMode, executeCommand]);

  // 9. W3C ARIA accessibility attribute bindings
  const ariaProps = useMemo(() => ({
    role: "listbox",
    "aria-label": "Insert Block Suggestions",
    "aria-activedescendant": isActive ? `plus-opt-${activeIndex}` : undefined
  }), [isActive, activeIndex]);

  const getOptionProps = useCallback((index: number, items: PlusCommand[]) => ({
    id: `plus-opt-${index}`,
    role: "option",
    "aria-selected": index === activeIndex
  }), [activeIndex]);

  // 10. Mouse interaction handlers with focus shift prevention guards
  const handleOptionMouseEnter = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleOptionMouseDown = useCallback((
    e: any,
    editor: EditorInstance | null,
    command: PlusCommand
  ) => {
    if (e && e.preventDefault) {
      e.preventDefault(); // Intercept browser mousedown behavior to avoid blurring the text editor cursor
    }
    executeCommand(editor, command);
  }, [executeCommand]);

  return {
    isActive,
    trigger,
    query,
    position: positionRef.current,
    activeIndex,
    setActiveIndex,
    mode,
    setMode,
    toggleMode,
    handleStateChange,
    moveDown,
    moveUp,
    reset,
    executeCommand,
    getDropdownStyles,
    handleKeyDown,
    ariaProps,
    getOptionProps,
    handleOptionMouseEnter,
    handleOptionMouseDown,
    activeModal,
    closeModal,
    submitModal
  };
}

export type PlusTriggerState = {
  trigger: "+";
  query: string;
  position: { from: number; to: number };
  isActive: boolean;
};
