/**
 * Core types for the headless pluggable Editor Engine.
 * Strict, extensible, and completely isolated from framework/UI runtimes.
 */

/**
 * Represents a single serializable node in the ProseMirror/TipTap abstract syntax tree (AST).
 */
export interface EditorContentNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: EditorContentNode[];
  marks?: Array<{
    type: string;
    attrs?: Record<string, unknown>;
  }>;
  text?: string;
}

/**
 * A standard, serializable JSON schema outline for the document state.
 * Allows safe data transfers between Next.js Server Components and Client Components.
 */
export interface EditorJSONContent {
  type: "doc";
  content: EditorContentNode[];
}

/**
 * Headless, framework-agnostic runtime interface for the Editor Engine.
 * Abstracts the underlying TipTap instance to enforce boundary isolation.
 */
export interface EditorInstance {
  /**
   * Checks if the editor contains no content.
   */
  isEmpty: boolean;

  /**
   * Checks if the browser focus is currently residing in the editor canvas.
   * Safe to reference on the server (will evaluate to false).
   */
  isFocused: boolean;

  /**
   * Checks if the editor is in writable or read-only mode.
   */
  isEditable: boolean;

  /**
   * Dynamic metrics: overall character count of the document.
   */
  characterCount: number;

  /**
   * Dynamic metrics: overall word count of the document.
   */
  wordCount: number;

  /**
   * Compiles the active document state into a standard HTML markup string.
   */
  getHTML: () => string;

  /**
   * Compiles the active document state into a serializable JSON node hierarchy.
   */
  getJSON: () => EditorJSONContent;

  /**
   * Mutates writable permissions dynamically.
   */
  setEditable: (editable: boolean) => void;

  /**
   * Focuses the selection cursor inside the editor canvas.
   */
  focus: (position?: "start" | "end" | "all" | number | null) => void;

  /**
   * Releases focus from the editor canvas.
   */
  blur: () => void;

  /**
   * Overwrites the active document state programmatically with a new content layout.
   */
  setContent: (content: string) => void;

  /**
   * Tears down internal event bindings and destroys the editor runtime.
   */
  destroy: () => void;

  /**
   * Safely dispatches a named document manipulation action.
   */
  execute: (commandName: string, ...args: unknown[]) => boolean;

  /**
   * Queries if a specific node or mark is present and styled inside the selection.
   */
  isActive: (name: string, attributes?: Record<string, unknown>) => boolean;

  /**
   * Gathers structural attributes belonging to the current selection node.
   */
  getAttributes: (name: string) => Record<string, unknown>;
}

/**
 * Type-safe configurations for the editor instance.
 */
export interface EditorConfig {
  /**
   * Placeholder string displayed as ghost text when content is blank.
   */
  placeholder: string;

  /**
   * Enables background saving hooks upon document mutations.
   */
  autoSave: boolean;

  /**
   * Pluggable toggle to enable/disable the background auto-save system.
   */
  enableAutoSave?: boolean;

  /**
   * Restricts document size. Hard limits characters typed into the canvas.
   */
  maxLength?: number;

  /**
   * Renders the editor canvas in read-only format.
   * @default false
   */
  readOnly?: boolean;

  /**
   * Delay in milliseconds to debounce autosave callbacks upon document shifts.
   * @default 300
   */
  debounceTime?: number;

  /**
   * Toggles whether ProseMirror tracks undo/redo transaction history stack levels.
   * @default true
   */
  enableHistory?: boolean;

  /**
   * Future-ready toggle to hook real-time Y.js WebRTC/WebSocket collaboration sessions.
   * @default false
   */
  enableCollaboration?: boolean;

  /**
   * Hydration data: the starting document in plain HTML or serializable JSON.
   */
  initialContent?: string | EditorJSONContent;

  /**
   * Optional autosave callback triggered upon content updates.
   */
  onAutoSave?: (html: string) => void | Promise<void>;
}

/**
 * Generic specification outlining properties of custom editor nodes or marks.
 */
export interface ExtensionDefinition {
  name: string;
  type: "node" | "mark" | "extension";
  options?: Record<string, unknown>;
}

/**
 * Pluggable middleware specification.
 * Permits developers to register extensions, actions, and key listeners dynamically.
 */
export interface EditorPlugin {
  name: string;
  extensions?: any[];
  commands?: Record<string, (editor: EditorInstance, ...args: unknown[]) => boolean>;
  onInit?: (editor: EditorInstance) => void;
  onUpdate?: (editor: EditorInstance) => void;
  onDestroy?: (editor: EditorInstance) => void;
  onSelectionChange?: (editor: EditorInstance) => void;
  metadata?: Record<string, unknown>;
}

/**
 * Generic base command signature representing a document transaction.
 */
export type EditorCommand<Args extends any[] = any[]> = (...args: Args) => boolean;

/**
 * Suite of inline character level text styling actions.
 */
export interface TextCommands {
  toggleBold: EditorCommand<[]>;
  toggleItalic: EditorCommand<[]>;
  toggleStrike: EditorCommand<[]>;
  clearFormatting: EditorCommand<[]>;
}

/**
 * Suite of media embeds and hyperlink insertions.
 */
export interface InsertCommands {
  insertLink: EditorCommand<[url: string]>;
  removeLink: EditorCommand<[]>;
  insertImage: EditorCommand<[src: string, alt?: string, title?: string, caption?: string]>;
  insertHorizontalRule: EditorCommand<[]>;
  insertList: EditorCommand<[type: "bullet" | "ordered" | "task"]>;
}

/**
 * Suite of structural layout blocks and block element swaps.
 */
export interface BlockCommands {
  setHeading: EditorCommand<[level: 1 | 2 | 3 | 4 | 5 | 6]>;
  setParagraph: EditorCommand<[]>;
  toggleBulletList: EditorCommand<[]>;
  toggleOrderedList: EditorCommand<[]>;
  toggleTaskList: EditorCommand<[]>;
}

/**
 * Centralized, strongly-typed command interface grouping all editor actions.
 * Exposes clean, destructurable namespaces without leaking low-level dependencies.
 */
export interface EditorCommands {
  text: TextCommands;
  insert: InsertCommands;
  block: BlockCommands;
  [key: string]: any;
}

/**
 * Unified return object representing an active pluggable editor session.
 * Exposes clean, destructurable namespaces without leaking low-level dependencies.
 */
export interface EditorEngineResult {
  editor: EditorInstance;
  commands: EditorCommands;
  plugins: EditorPlugin[];
}
