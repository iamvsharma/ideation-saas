import { Extension } from "@tiptap/core";
import { Editor } from "@tiptap/react";
import { Plugin as ProseMirrorPlugin } from "@tiptap/pm/state";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorInstance, EditorConfig, EditorJSONContent } from "../types";
import { isBrowser } from "./ssr";

/**
 * Concrete implementation of the abstract EditorInstance.
 * Wraps TipTap's Editor engine safely, isolating ProseMirror structures from components.
 */
export class TipTapEditorWrapper implements EditorInstance {
  private editor: Editor;
  private config: EditorConfig;

  constructor(editor: Editor, config: EditorConfig) {
    this.editor = editor;
    this.config = config;
  }

  public get isEmpty(): boolean {
    return this.editor.isEmpty;
  }

  public get isFocused(): boolean {
    return this.editor.isFocused;
  }

  public get isEditable(): boolean {
    return this.editor.isEditable;
  }

  public get characterCount(): number {
    const text = this.editor.getText();
    return text.length;
  }

  public get wordCount(): number {
    const text = this.editor.getText();
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  }

  public getHTML(): string {
    return this.editor.getHTML();
  }

  public getJSON(): EditorJSONContent {
    return this.editor.getJSON() as EditorJSONContent;
  }

  public setEditable(editable: boolean): void {
    this.editor.setEditable(editable);
    this.config.readOnly = !editable;
  }

  public focus(position: "start" | "end" | "all" | number | null = null): void {
    this.editor.commands.focus(position as any);
  }

  public blur(): void {
    this.editor.commands.blur();
  }

  public destroy(): void {
    this.editor.destroy();
  }

  public setContent(content: string): void {
    this.editor.commands.setContent(content);
  }

  /**
   * Safely dispatches standard formatting or custom node actions.
   */
  public execute(commandName: string, ...args: unknown[]): boolean {
    const commandFn = (this.editor.commands as any)[commandName];
    if (typeof commandFn === "function") {
      try {
        return commandFn(...args);
      } catch (error) {
        console.error(`Error executing editor command [${commandName}]:`, error);
        return false;
      }
    }
    console.warn(`Editor command [${commandName}] is not registered in the TipTap schema.`);
    return false;
  }

  public isActive(name: string, attributes?: Record<string, unknown>): boolean {
    return this.editor.isActive(name, attributes);
  }

  public getAttributes(name: string): Record<string, unknown> {
    return this.editor.getAttributes(name);
  }

  /**
   * Expose low-level editor reference for React adapter updates.
   */
  public getRawInstance(): Editor {
    return this.editor;
  }
}

export interface CreateEditorInstanceOptions {
  config: Partial<EditorConfig>;
  extensions?: any[];
}

/**
 * Reusable, framework-agnostic factory function to instantiate TipTap core wrappers.
 * Fully SSR-safe and isolates all internal TipTap modules behind our type boundaries.
 */
export function createEditorInstance(options: CreateEditorInstanceOptions): EditorInstance | null {
  const { config, extensions } = options;

  // Next.js Server Safety Guard
  if (!isBrowser()) {
    return null;
  }

  try {
    const activeConfig: EditorConfig = {
      placeholder: config.placeholder ?? "Start writing...",
      autoSave: config.autoSave ?? false,
      maxLength: config.maxLength,
      readOnly: config.readOnly ?? false,
      debounceTime: config.debounceTime ?? 300,
      enableHistory: config.enableHistory ?? true,
      enableCollaboration: config.enableCollaboration ?? false,
      initialContent: config.initialContent
    };

    // Safe, lightweight MaxLength ProseMirror transaction filter extension
    const MaxLengthExtension = Extension.create({
      name: "maxLength",
      addProseMirrorPlugins() {
        return [
          new ProseMirrorPlugin({
            filterTransaction: (tr, state) => {
              if (activeConfig.maxLength === undefined) return true;
              
              const nextText = tr.doc.textContent;
              if (nextText.length > activeConfig.maxLength && tr.docChanged) {
                // Allow deletion transactions to enable recovery
                const prevText = state.doc.textContent;
                if (nextText.length < prevText.length) {
                  return true;
                }
                return false;
              }
              return true;
            }
          })
        ];
      }
    });

    // Compile default extensions with custom configuration
    const compiledExtensions = [
      StarterKit.configure({
        undoRedo: activeConfig.enableHistory !== false ? {
          depth: 100
        } : false
      }),
      Placeholder.configure({
        placeholder: activeConfig.placeholder,
        emptyEditorClass: "is-editor-empty"
      }),
      MaxLengthExtension,
      ...(extensions || [])
    ];

    // Build the headless instance on the browser
    const editor = new Editor({
      element: undefined, // Headless initialization (no direct binding to window document element)
      extensions: compiledExtensions,
      content: activeConfig.initialContent,
      editable: !activeConfig.readOnly,
      onCreate: () => {
        console.log("Headless TipTap core wrapped instance successfully created.");
      }
    });

    return new TipTapEditorWrapper(editor, activeConfig);
  } catch (error) {
    console.error("Critical: Failed to build TipTap editor instance:", error);
    return null;
  }
}
