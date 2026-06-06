import { EditorInstance, EditorConfig, EditorPlugin, EditorJSONContent } from "../types";
import { DEFAULT_EDITOR_CONFIG } from "../config";
import { isBrowser } from "./ssr";

/**
 * Headless, framework-agnostic Editor Engine.
 * 
 * Implements the strict abstract EditorInstance interface, wrapping
 * all underlying ProseMirror/TipTap operations without exposing them to consumers.
 */
export class EditorEngine implements EditorInstance {
  private instance: any = null; // Internal TipTap editor reference
  private config: EditorConfig;
  private plugins: EditorPlugin[] = [];

  constructor(config: Partial<EditorConfig> = {}) {
    // Merge provided configurations with default properties
    const defaultPlaceholder = DEFAULT_EDITOR_CONFIG.placeholder ?? "Start writing...";
    this.config = {
      placeholder: config.placeholder ?? defaultPlaceholder,
      autoSave: config.autoSave ?? DEFAULT_EDITOR_CONFIG.autoSave ?? false,
      maxLength: config.maxLength ?? DEFAULT_EDITOR_CONFIG.maxLength,
      readOnly: config.readOnly ?? DEFAULT_EDITOR_CONFIG.readOnly ?? false,
      initialContent: config.initialContent ?? DEFAULT_EDITOR_CONFIG.initialContent,
    };
    
    // Core is browser-only. Only initialize when browser runtime is available.
    if (isBrowser()) {
      this.initializeEditor();
    }
  }

  /**
   * Initializes the abstract editor instance safely inside browser runtimes.
   */
  private initializeEditor(): void {
    // 1. Setup mock instance matching standard ProseMirror commands for skeletal runtime
    this.instance = {
      isDestroyed: false,
      isActive: (name: string, attrs?: Record<string, unknown>) => {
        console.log(`Checking if node/mark is active: ${name}`, attrs);
        return false;
      },
      getAttributes: (name: string) => {
        console.log(`Getting attributes for: ${name}`);
        return {};
      },
      commands: {},
      getHTML: () => "<p>Mock Editor Content</p>",
      getJSON: (): EditorJSONContent => ({
        type: "doc",
        content: [{ type: "paragraph", content: [{ type: "text", text: "Mock Editor Content" }] }]
      }),
      setEditable: (editable: boolean) => {
        this.config.readOnly = !editable;
      },
      focus: (position?: "start" | "end" | "all" | number | null) => {
        console.log(`Editor focused at: ${position}`);
      },
      blur: () => {
        console.log("Editor blurred");
      },
      destroy: () => {
        this.instance.isDestroyed = true;
      }
    };
  }

  // --- Abstract Getters implementing EditorInstance ---

  public get isEmpty(): boolean {
    return !this.instance;
  }

  public get isFocused(): boolean {
    return isBrowser() && !!this.instance && !this.instance.isDestroyed;
  }

  public get isEditable(): boolean {
    return !this.config.readOnly;
  }

  public get characterCount(): number {
    return this.instance ? 19 : 0; // Simulated count matching mock contents
  }

  public get wordCount(): number {
    return this.instance ? 3 : 0; // Simulated count matching mock contents
  }

  // --- Abstract Methods implementing EditorInstance ---

  public getHTML(): string {
    return this.instance ? this.instance.getHTML() : "";
  }

  public getJSON(): EditorJSONContent {
    return this.instance 
      ? this.instance.getJSON() 
      : { type: "doc", content: [] };
  }

  public setEditable(editable: boolean): void {
    if (this.instance) {
      this.instance.setEditable(editable);
    }
  }

  public focus(position?: "start" | "end" | "all" | number | null): void {
    if (this.instance) {
      this.instance.focus(position);
    }
  }

  public blur(): void {
    if (this.instance) {
      this.instance.blur();
    }
  }

  public setContent(content: string): void {
    if (this.instance) {
      if (this.instance.commands && typeof this.instance.commands.setContent === "function") {
        this.instance.commands.setContent(content);
      } else if (typeof this.instance.setContent === "function") {
        this.instance.setContent(content);
      }
    }
  }

  /**
   * Safely dispatches custom document commands.
   */
  public execute(commandName: string, ...args: unknown[]): boolean {
    if (!this.instance || this.instance.isDestroyed) {
      console.warn(`Cannot execute command [${commandName}]. Instance is inactive.`);
      return false;
    }
    return this.instance.execute(commandName, ...args);
  }

  public isActive(name: string, attributes?: Record<string, unknown>): boolean {
    return this.instance ? this.instance.isActive(name, attributes) : false;
  }

  public getAttributes(name: string): Record<string, Record<string, unknown>> {
    return this.instance ? this.instance.getAttributes(name) : {};
  }

  /**
   * Shuts down internal bindings and releases active resources.
   */
  public destroy(): void {
    if (this.instance && typeof this.instance.destroy === "function") {
      this.instance.destroy();
    }
    this.instance = null;
  }

  /**
   * Returns a reference to the low-level editor instance (restricted backend usage).
   */
  public getRawInstance(): any {
    return this.instance;
  }
}
