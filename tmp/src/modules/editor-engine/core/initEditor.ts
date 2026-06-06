import { createEditorInstance } from "./createEditorInstance";
import { EditorInstance, EditorConfig, EditorPlugin, EditorEngineResult, EditorCommands } from "../types";
import { isBrowser } from "./ssr";
import { createCommands } from "../commands";
import { registerPlugins, PluginManager } from "../plugins";
import { DEFAULT_EDITOR_CONFIG } from "../config";

export interface InitEditorOptions {
  /**
   * Safe config details for the editor canvas.
   */
  config: Partial<EditorConfig>;

  /**
   * Dynamic custom extensions to inject into the schema (merged with defaults).
   */
  extensions?: any[];

  /**
   * Pluggable middleware modules executing on key lifecycle phases.
   */
  plugins?: EditorPlugin[];
}

/**
 * Orchestrating initialization layer for the Editor Engine.
 * 
 * Sets up isolated instances, merges dynamic extensions, configures settings,
 * binds plugin lifecycle loops, and returns a clean, minimal EditorEngineResult structure.
 */
export function initEditor(options: InitEditorOptions): EditorEngineResult | null {
  const { config, extensions, plugins: rawPlugins = [] } = options;

  // Next.js Server-Side safe guard
  if (!isBrowser()) {
    return null;
  }

  // A. Combine incoming configuration with type-safe static defaults
  const mergedConfig: EditorConfig = {
    ...DEFAULT_EDITOR_CONFIG,
    ...config
  };

  const pluginRegistry = registerPlugins(rawPlugins);
  const plugins = pluginRegistry.plugins;

  // 1. Combine direct custom extensions with plugin aggregated extensions safely
  const aggregatedExtensions = pluginRegistry.extensions;
  const mergedExtensions = [
    ...(extensions || []),
    ...aggregatedExtensions
  ];

  // 2. Initialize the headless core wrapper instance
  const editor = createEditorInstance({ config: mergedConfig, extensions: mergedExtensions });
  if (!editor) {
    return null;
  }

  // 2. Initialize the dynamic plugins lifecycle manager
  const manager = new PluginManager(plugins);

  // 3. Execute onInit lifecycle hooks safely
  manager.broadcastInit(editor);

  // 4. Extract raw instance to dynamically bind transaction update and selection changes
  const rawInstance = (editor as any).getRawInstance ? (editor as any).getRawInstance() : null;
  if (rawInstance && typeof rawInstance.on === "function") {
    
    // Bind transaction keystroke updates and selection shifts
    const handleUpdate = () => {
      manager.broadcastUpdate(editor, mergedConfig.debounceTime);

      // Perform local autosave if configured
      if (mergedConfig.autoSave && typeof mergedConfig.onAutoSave === "function") {
        if ((editor as any)._autoSaveTimer) {
          clearTimeout((editor as any)._autoSaveTimer);
        }
        (editor as any)._autoSaveTimer = setTimeout(() => {
          mergedConfig.onAutoSave!(editor.getHTML());
        }, mergedConfig.debounceTime ?? 300);
      }
    };

    const handleSelectionUpdate = () => {
      manager.broadcastSelectionChange(editor);
    };

    rawInstance.on("transaction", handleUpdate);
    rawInstance.on("selectionUpdate", handleSelectionUpdate);

    // 5. Wrap destroy function to safely trigger onDestroy hooks and clean up event listeners
    const originalDestroy = editor.destroy.bind(editor);
    editor.destroy = () => {
      // Clear any pending autosave timers
      if ((editor as any)._autoSaveTimer) {
        clearTimeout((editor as any)._autoSaveTimer);
        (editor as any)._autoSaveTimer = null;
      }

      try {
        rawInstance.off("transaction", handleUpdate);
        rawInstance.off("selectionUpdate", handleSelectionUpdate);
      } catch (e) {
        // Safe fail-over
      }

      // Execute plugin cleanup hooks safely
      manager.broadcastDestroy(editor);

      // Perform original TipTap teardown
      originalDestroy();
    };
  }

  // 5. Define abstracted, type-safe suite of standard document actions
  const commands = createCommands(editor, plugins);

  // 6. Return the unified clean engine session object
  return {
    editor,
    commands,
    plugins
  };
}
