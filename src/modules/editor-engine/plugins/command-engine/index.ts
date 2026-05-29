// 🔌 Reusable Command Engine Plugin: Main Entry Point

export {
  createTriggerPlugin,
  extractTriggerQuery,
  extractQuery,
  isValidContext
} from "./trigger";

export type {
  TriggerCharacter,
  TriggerState,
  TriggerPluginConfig
} from "./trigger";

export type {
  PlusCommandCategory,
  PlusCommand,
  CommandActionType,
  CommandModalType,
  CommandModalConfig,
  PreviewData,
  CommandCategory,
  CommandEngineConfig,
  CommandEngineRegistry
} from "./registry";

export {
  PLUS_COMMAND_CATEGORIES,
  DEFAULT_PLUS_COMMANDS,
  groupCommands,
  getDefaultCommands,
  initCommandEngine
} from "./registry";

export {
  filterPlusCommands,
  filterCommands,
  groupCommandsByCategory,
  rankCommands,
  searchCommands
} from "./filter";

export type {
  SearchStrategy
} from "./filter";

export {
  initialDropdownState,
  dropdownReducer
} from "./state";

export type {
  DropdownState,
  DropdownAction
} from "./state";

export {
  removeTriggerText,
  executeCommand,
  postExecutionHandler,
  executePlusCommand,
  insertHeadingBlock,
  insertParagraphBlock,
  insertImageBlock,
  insertDividerBlock,
  insertEmbedBlock
} from "./execution";

export type {
  PostExecutionOptions
} from "./execution";

export {
  getCursorPosition,
  calculatePanelPosition,
  adjustPositionForOverflow,
  useResponsiveLayout
} from "./positioning";

export type {
  CursorPosition,
  PanelPlacement,
  PositionCoordinates,
  DeviceLayoutMode
} from "./positioning";

export {
  commandEngineStore,
  useCommandEngine,
  useCommandEngineActions
} from "./store";

export type {
  CommandEngineState,
  CommandEngineListener,
  CommandEngineActions
} from "./store";
