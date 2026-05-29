export * from "./PluginManager";
export * from "./register";
export * from "./seo-plugin";
export * from "./ai-plugin";
export * from "./slash-command";
export * from "./floating-toolbar";
export * from "./auto-save";
export * from "./collaboration";

// Explicitly export from command-engine to avoid filterCommands naming collision with slash-command
export {
  createTriggerPlugin,
  extractTriggerQuery,
  extractQuery,
  isValidContext,
  PLUS_COMMAND_CATEGORIES,
  DEFAULT_PLUS_COMMANDS,
  groupCommands,
  getDefaultCommands,
  initCommandEngine,
  filterPlusCommands,
  groupCommandsByCategory,
  rankCommands,
  searchCommands,
  initialDropdownState,
  dropdownReducer,
  removeTriggerText,
  executeCommand,
  postExecutionHandler,
  executePlusCommand,
  insertHeadingBlock,
  insertParagraphBlock,
  insertImageBlock,
  insertDividerBlock,
  insertEmbedBlock,
  getCursorPosition,
  calculatePanelPosition,
  adjustPositionForOverflow,
  useResponsiveLayout,
  commandEngineStore,
  useCommandEngine,
  useCommandEngineActions
} from "./command-engine";

export type {
  TriggerCharacter,
  TriggerState,
  TriggerPluginConfig,
  PlusCommandCategory,
  PlusCommand,
  CommandActionType,
  CommandModalType,
  CommandModalConfig,
  PreviewData,
  CommandCategory,
  CommandEngineConfig,
  CommandEngineRegistry,
  SearchStrategy,
  DropdownState,
  DropdownAction,
  PostExecutionOptions,
  CursorPosition,
  PanelPlacement,
  PositionCoordinates,
  DeviceLayoutMode,
  CommandEngineState,
  CommandEngineListener,
  CommandEngineActions
} from "./command-engine";
