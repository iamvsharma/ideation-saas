import { EditorInstance, EditorConfig } from "./engine";

/**
 * Types and interfaces for the Editor Engine plugin system.
 * Built with absolute type-safety, enforcing strict boundaries.
 */

export interface PluginContext {
  /**
   * Reference to the abstract EditorInstance wrapper.
   */
  editor: EditorInstance;
  
  /**
   * Safe access to the active engine configuration context.
   */
  config: EditorConfig;
  
  /**
   * Type-safe utility to invoke document commands.
   */
  dispatch: (name: string, ...args: unknown[]) => boolean;
}

export interface EditorPluginLifecycle {
  /**
   * Called immediately prior to TipTap editor initialization.
   * Enables modifications to configuration objects.
   */
  onBeforeInit?: (config: EditorConfig) => void;

  /**
   * Called once the editor has finished initializing and has mounted.
   */
  onInit?: (context: PluginContext) => void;

  /**
   * Called on every editor transaction shift, keystroke, or text change.
   */
  onTransaction?: (context: PluginContext) => void;

  /**
   * Called before destruction to unbind event listeners and prevent memory leaks.
   */
  onDestroy?: (context: PluginContext) => void;
}

export interface PluggableModule {
  name: string;
  version: string;
  lifecycle: EditorPluginLifecycle;
}
