/**
 * Public Entrypoint API for the Pluggable Editor Engine.
 * 
 * Complies with Feature-Sliced Design (FSD) boundaries and Clean Architecture.
 * Hides all internal implementation details, exposing only the types, core classes,
 * command suites, and React adapter hooks.
 */

// 1. Core Headless Engine Wrapper & SSR safety
export { EditorEngine, createEditorInstance, initEditor, isBrowser, runInBrowser } from "./core";

// 2. Custom Commands
export {
  toggleBold,
  toggleItalic,
  toggleStrike,
  clearFormatting,
  setHeading,
  setParagraph,
  toggleBulletList,
  toggleOrderedList,
  toggleTaskList,
  insertLink,
  removeLink,
  insertImage,
  insertHorizontalRule,
  insertList,
  createCommands
} from "./commands";

// 3. Configurations
export { DEFAULT_EDITOR_CONFIG, EDITOR_LIMITS } from "./config";

// 4. Custom Plugins & Orchestrator
export { PluginManager, registerPlugins, createSEOPlugin, createAIPlugin, createSlashCommandPlugin, extractSlashQuery, SlashCommandRegistry, DEFAULT_SLASH_COMMANDS, filterCommands, executeSlashCommand, calculateDropdownPosition, createFloatingToolbarPlugin, isValidSelection, calculateToolbarPosition, createAutoSavePlugin, getContent, debounce, useDebouncedCallback, generateHash, withRetry, createCollabTrackerPlugin, throttle, createCollabCursorPlugin, createCollaborationPlugin, MockCollaborationProvider, createMockProvider, createTriggerPlugin, extractTriggerQuery, isValidContext, extractQuery, DEFAULT_PLUS_COMMANDS, PLUS_COMMAND_CATEGORIES, groupCommands, filterPlusCommands, groupCommandsByCategory, rankCommands, searchCommands, initialDropdownState, dropdownReducer, executePlusCommand, getCursorPosition, calculatePanelPosition, adjustPositionForOverflow, useResponsiveLayout, removeTriggerText, executeCommand, insertHeadingBlock, insertParagraphBlock, insertImageBlock, insertDividerBlock, insertEmbedBlock, postExecutionHandler, getDefaultCommands, initCommandEngine, commandEngineStore, useCommandEngine, useCommandEngineActions } from "./plugins";
export type { SEOPluginConfig, SEOAnalysisResult, AIPluginConfig, CompiledPluginRegistry, SlashCommandState, SlashPluginConfig, SlashCommand, DropdownCoordinates, SelectionState, FloatingToolbarConfig, ToolbarCoordinates, AutoSavePluginConfig, SaveFormat, SaveContent, AutoSaveHandler, AutoSaveHandlerConfig, SaveStatus, AutoSaveState, RetryOptions, EditorUpdate, UserPresence, CursorAwareness, CollaborationProvider, LocalUpdate, CollabTrackerConfig, CollabCursorConfig, CollaborationPluginConfig, TriggerCharacter, TriggerState, TriggerPluginConfig, PlusCommandCategory, PlusCommand, CommandCategory, SearchStrategy, DropdownState, DropdownAction, CursorPosition, PanelPlacement, PositionCoordinates, DeviceLayoutMode, PostExecutionOptions, CommandActionType, CommandModalType, CommandModalConfig, PreviewData, CommandEngineConfig, CommandEngineRegistry, CommandEngineState, CommandEngineListener, CommandEngineActions } from "./plugins";

// 5. React Hooks & Adapters (Next.js client-side execution)
export { useEditorEngine, useEditorState, useSlashCommand, useFloatingToolbar, useAutoSave, useCollaboration, useCommandTrigger } from "./hooks";
export type { EditorSessionState, UseEditorEngineOptions, UseEditorEngineResult, UseSlashCommandOptions, UseSlashCommandResult, UseFloatingToolbarOptions, UseFloatingToolbarResult, UseAutoSaveOptions, UseAutoSaveResult, AutoSaveSystemConfig, UseCollaborationOptions, UseCollaborationResult, UseCommandTriggerResult, PlusTriggerState, ActiveModalState } from "./hooks";

// 5b. React Components
export { CommandModals } from "./components/CommandModals";
export type { CommandModalsProps } from "./components/CommandModals";
export { CommandDropdown } from "./components/CommandDropdown";
export type { CommandDropdownProps } from "./components/CommandDropdown";
export { FloatingPlusMenu } from "./components/FloatingPlusMenu";
export type { FloatingPlusMenuProps } from "./components/FloatingPlusMenu";

// 6. Types and Interfaces
export type {
  EditorContentNode,
  EditorJSONContent,
  EditorInstance,
  EditorConfig,
  ExtensionDefinition,
  EditorPlugin,
  EditorCommands,
  EditorEngineResult,
  PluggableModule,
  EditorPluginLifecycle,
  PluginContext,
  EditorCommand,
  TextCommands,
  InsertCommands,
  BlockCommands
} from "./types";
export type { ExtensionConfig, BaseExtensionsConfig, HeadingExtensionConfig, ParagraphExtensionConfig, ImageExtensionConfig, ListExtensionsConfig, DefaultExtensionsConfig } from "./extensions";
export { DEFAULT_EXTENSIONS, getCompiledDefaultExtensions, getBaseExtensions, createHeadingExtension, createParagraphExtension, createImageExtension, createListExtensions, getDefaultExtensions } from "./extensions";
