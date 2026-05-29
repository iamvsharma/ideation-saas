import { EditorPlugin, ExtensionDefinition, EditorInstance } from "../types";

export interface CompiledPluginRegistry {
  /**
   * The list of successfully validated and registered plugins.
   */
  plugins: EditorPlugin[];

  /**
   * Aggregated custom TipTap node and mark extensions introduced by all registered plugins.
   */
  extensions: ExtensionDefinition[];

  /**
   * Flat map of conflict-free aggregated plugin commands, resolved via scoped plugin names.
   */
  commands: Record<string, (editor: EditorInstance, ...args: any[]) => boolean>;

  /**
   * Dynamic retrieval API to fetch specific registered plugins by name.
   */
  getPlugin: (name: string) => EditorPlugin | undefined;
}

/**
 * Validates, registers, and compiles a set of editor plugins into a secure, isolated registry object.
 * 
 * Safe for Next.js App Router and multi-instance scenarios:
 * 1. Maintains absolutely zero global states or singletons.
 * 2. Scopes registries inside localized lexical closures returned from each execution.
 * 3. Enforces unique name keys and structurally audits plugin schemas.
 */
export function registerPlugins(plugins: EditorPlugin[] = []): CompiledPluginRegistry {
  const registeredPlugins: EditorPlugin[] = [];
  const registeredNames = new Set<string>();
  const aggregatedExtensions: ExtensionDefinition[] = [];
  const aggregatedCommands: Record<string, (editor: EditorInstance, ...args: any[]) => boolean> = {};

  plugins.forEach(plugin => {
    // 1. Validation Guards
    if (!plugin) {
      console.warn("Skipping plugin registration: Plugin block is null or undefined.");
      return;
    }

    if (!plugin.name) {
      console.warn("Skipping plugin registration: Missing required [name] attribute.");
      return;
    }

    if (registeredNames.has(plugin.name)) {
      console.warn(`Skipping plugin registration: Duplicate plugin name [${plugin.name}] detected. Skipping collision...`);
      return;
    }

    // 2. Structural Schema Registration
    registeredNames.add(plugin.name);
    registeredPlugins.push(plugin);

    // 3. Aggregate custom TipTap node/mark schemas introduced by the plugin
    if (Array.isArray(plugin.extensions)) {
      aggregatedExtensions.push(...plugin.extensions);
    }

    // 4. Scopes and compiles plugin commands to prevent conflicts across different plugins
    if (plugin.commands) {
      Object.keys(plugin.commands).forEach(commandName => {
        const cmdFn = plugin.commands![commandName];
        if (typeof cmdFn === "function") {
          aggregatedCommands[`${plugin.name}:${commandName}`] = cmdFn;
        }
      });
    }
  });

  return {
    plugins: registeredPlugins,
    extensions: aggregatedExtensions,
    commands: aggregatedCommands,
    getPlugin: (name: string) => registeredPlugins.find(p => p.name === name)
  };
}
