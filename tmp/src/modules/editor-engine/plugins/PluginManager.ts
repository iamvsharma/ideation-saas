import { EditorPlugin, EditorInstance } from "../types";

/**
 * Enterprise-grade lifecycle manager for editor plugins.
 * 
 * Complies with Next.js App Router and FSD standards:
 * 1. Safe execution insulation (crashes in one plugin cannot affect other plugins or block the main editor threads).
 * 2. Fully supports both synchronous and asynchronous plugin operations.
 * 3. Incorporates a debounced update pipeline for content edits, avoiding UI lag during high-frequency typing.
 * 4. Zero global states, maintaining complete isolation for concurrent editor instances.
 */
export class PluginManager {
  private plugins: EditorPlugin[] = [];
  private debounceTimer: NodeJS.Timeout | null = null;

  constructor(plugins: EditorPlugin[] = []) {
    this.plugins = plugins;
  }

  /**
   * Safe execution wrapper isolating plugin execution from core editor loops.
   */
  private safeExecute(
    pluginName: string,
    hookName: string,
    action: () => void | Promise<void>
  ): void {
    try {
      const result = action();
      
      // Support and handle async Promise rejections headlessly
      if (result instanceof Promise) {
        result.catch(error => {
          console.error(
            `[PluginManager] Asynchronous failure in plugin [${pluginName}] during [${hookName}]:`,
            error
          );
        });
      }
    } catch (error) {
      console.error(
        `[PluginManager] Synchronous failure in plugin [${pluginName}] during [${hookName}]:`,
        error
      );
    }
  }

  /**
   * Broadcasts the onInit event to all registered plugins.
   */
  public broadcastInit(editor: EditorInstance): void {
    this.plugins.forEach(plugin => {
      if (plugin.onInit) {
        this.safeExecute(plugin.name, "onInit", () => plugin.onInit!(editor));
      }
    });
  }

  /**
   * Broadcasts the onUpdate event to all registered plugins, with debouncing
   * to protect UI rendering thread frame times.
   */
  public broadcastUpdate(editor: EditorInstance, debounceMs: number = 100): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    this.debounceTimer = setTimeout(() => {
      this.plugins.forEach(plugin => {
        if (plugin.onUpdate) {
          this.safeExecute(plugin.name, "onUpdate", () => plugin.onUpdate!(editor));
        }
      });
    }, debounceMs);
  }

  /**
   * Broadcasts caret selection changes to active plugins.
   */
  public broadcastSelectionChange(editor: EditorInstance): void {
    this.plugins.forEach(plugin => {
      if (plugin.onSelectionChange) {
        this.safeExecute(plugin.name, "onSelectionChange", () => plugin.onSelectionChange!(editor));
      }
    });
  }

  /**
   * Shuts down all active plugins and triggers cleanup hooks.
   */
  public broadcastDestroy(editor: EditorInstance): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }

    this.plugins.forEach(plugin => {
      if (plugin.onDestroy) {
        this.safeExecute(plugin.name, "onDestroy", () => plugin.onDestroy!(editor));
      }
    });
  }
}
