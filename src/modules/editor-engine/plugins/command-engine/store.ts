import { useSyncExternalStore } from "react";
import { PlusCommand, getDefaultCommands } from "./registry";
import { filterCommands } from "./filter";
import { EditorInstance } from "../../types";

export interface CommandEngineState {
  trigger: "/" | "+" | null;
  query: string;
  items: PlusCommand[];
  position: { x: number; y: number } | null;
  isOpen: boolean;
  activeIndex: number;
}

export type CommandEngineListener = (state: CommandEngineState) => void;

export interface CommandEngineActions {
  selectItem: (index: number) => void;
  navigate: (direction: "up" | "down") => void;
  close: () => void;
  open: (trigger?: "/" | "+") => void;
  setQuery: (query: string) => void;
}

/**
 * Headless Command Engine Store utilizing external subscription model.
 * 100% decoupled from React UI layers and editor internals, fulfilling Radix-like design constraints.
 */
class HeadlessCommandEngineStore {
  private state: CommandEngineState = {
    trigger: null,
    query: "",
    items: [],
    position: null,
    isOpen: false,
    activeIndex: 0
  };

  private editorInstance: EditorInstance | null = null;
  private listeners = new Set<CommandEngineListener>();

  /**
   * Register the active editor instance privately.
   * Keeps editor APIs unexposed to UI components.
   */
  public setEditor = (editor: EditorInstance | null): void => {
    this.editorInstance = editor;
  };

  /**
   * Safe getter retrieving a read-only snapshot of current engine state.
   */
  public getState = (): CommandEngineState => {
    return this.state;
  };

  /**
   * Safe state updater which triggers registered subscriber triggers.
   */
  public setState = (newState: Partial<CommandEngineState>): void => {
    this.state = {
      ...this.state,
      ...newState
    };
    this.listeners.forEach((listener) => {
      try {
        listener(this.state);
      } catch (err) {
        console.error("[CommandStore] Listener broadcast error:", err);
      }
    });
  };

  /**
   * Registers a subscriber listener callback and returns a teardown cleanup hook.
   */
  public subscribe = (listener: CommandEngineListener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  /**
   * --- TASK 10.2: Expose Actions ---
   * Executes the command at index and closes the insertion menu safely.
   */
  public selectItem = (index: number): void => {
    const { items, isOpen } = this.state;
    if (!isOpen || items.length === 0) return;

    const targetIndex = Math.max(0, Math.min(index, items.length - 1));
    const command = items[targetIndex];

    if (command && this.editorInstance) {
      try {
        command.action(this.editorInstance);
      } catch (err) {
        console.error(`[CommandEngine] Action execution failed for command ${command.id}:`, err);
      }
    }

    this.close();
  };

  /**
   * --- TASK 10.2: Expose Actions ---
   * Updates current highlighted circular indices list.
   */
  public navigate = (direction: "up" | "down"): void => {
    const { items, isOpen, activeIndex } = this.state;
    if (!isOpen || items.length === 0) return;

    let nextIndex = activeIndex;
    if (direction === "down") {
      nextIndex = (activeIndex + 1) % items.length;
    } else {
      nextIndex = (activeIndex - 1 + items.length) % items.length;
    }

    this.setState({ activeIndex: nextIndex });
  };

  /**
   * --- TASK 10.2: Expose Actions ---
   * Resets active store attributes safely.
   */
  public close = (): void => {
    this.setState({
      trigger: null,
      query: "",
      items: [],
      position: null,
      isOpen: false,
      activeIndex: 0
    });
  };

  /**
   * --- TASK 10.2: Expose Actions ---
   * Manually activates insertion flow for trigger.
   */
  public open = (trigger: "/" | "+" = "/"): void => {
    const allCommands = getDefaultCommands();
    const filtered = filterCommands("", allCommands, trigger);
    this.setState({
      trigger,
      query: "",
      items: filtered,
      isOpen: true,
      position: { x: 0, y: 0 },
      activeIndex: 0
    });
  };

  /**
   * --- TASK 10.2: Expose Actions ---
   * Updates queries and filters matching results safely.
   */
  public setQuery = (query: string): void => {
    const { trigger } = this.state;
    const allCommands = getDefaultCommands();
    const filtered = trigger 
      ? filterCommands(query, allCommands, trigger) 
      : allCommands;

    this.setState({
      query,
      items: filtered,
      activeIndex: 0
    });
  };
}

export const commandEngineStore = new HeadlessCommandEngineStore();

/**
 * Headless React Hook providing safe read-only access to command engine states.
 * Employs useSyncExternalStore to bypass layout-thrashing renders and redundant repaints.
 */
export function useCommandEngine(): CommandEngineState {
  return useSyncExternalStore(
    commandEngineStore.subscribe,
    commandEngineStore.getState,
    commandEngineStore.getState
  );
}

/**
 * Headless React Hook returning stable action dispatch functions.
 * Primitives are natively bound to the static store instance, preventing render-recreations.
 */
export function useCommandEngineActions(): CommandEngineActions {
  return {
    selectItem: commandEngineStore.selectItem,
    navigate: commandEngineStore.navigate,
    close: commandEngineStore.close,
    open: commandEngineStore.open,
    setQuery: commandEngineStore.setQuery
  };
}
