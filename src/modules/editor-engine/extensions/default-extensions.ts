import StarterKit from "@tiptap/starter-kit";

/**
 * Basic configuration schema to dynamically toggle or adjust StarterKit extensions.
 */
export interface BaseExtensionsConfig {
  enableHistory?: boolean;
  enableBold?: boolean;
  enableItalic?: boolean;
  enableStrike?: boolean;
  enableHeading?: boolean;
  enableBulletList?: boolean;
  enableOrderedList?: boolean;
  enableBlockquote?: boolean;
  enableCodeBlock?: boolean;
  enableHorizontalRule?: boolean;
  
  historyOptions?: {
    depth?: number;
    newGroupDelay?: number;
  };
  
  headingOptions?: {
    levels?: Array<1 | 2 | 3 | 4 | 5 | 6>;
  };
}

export interface ExtensionConfig {
  name: string;
  options?: Record<string, any>;
  enabled: boolean;
}

/**
 * Declares the standard extensions included in the default editor configuration.
 */
export const DEFAULT_EXTENSIONS: ExtensionConfig[] = [
  { name: "document", enabled: true },
  { name: "paragraph", enabled: true },
  { name: "text", enabled: true },
  { name: "history", options: { depth: 100 }, enabled: true },
  { name: "bold", enabled: true },
  { name: "italic", enabled: true },
  { name: "strike", enabled: true }
];

/**
 * Reusable, framework-agnostic factory function to dynamically compile StarterKit.
 * 
 * Safe for Next.js SSR hydration since it produces pure JavaScript configurations
 * with no references to document, window, or local DOM elements.
 */
export function getBaseExtensions(config: BaseExtensionsConfig = {}): any[] {
  const {
    enableHistory = true,
    enableBold = true,
    enableItalic = true,
    enableStrike = true,
    enableHeading = true,
    enableBulletList = true,
    enableOrderedList = true,
    enableBlockquote = true,
    enableCodeBlock = true,
    enableHorizontalRule = true,
    historyOptions = { depth: 100 },
    headingOptions = { levels: [1, 2, 3, 4, 5, 6] }
  } = config;

  return [
    StarterKit.configure({
      // Toggle or configure history mechanics
      undoRedo: enableHistory ? historyOptions : false,

      // Dynamic Marks toggling
      bold: enableBold ? {} : false,
      italic: enableItalic ? {} : false,
      strike: enableStrike ? {} : false,

      // Dynamic Nodes toggling and parameters customization
      heading: enableHeading ? headingOptions : false,
      bulletList: enableBulletList ? {} : false,
      orderedList: enableOrderedList ? {} : false,
      blockquote: enableBlockquote ? {} : false,
      codeBlock: enableCodeBlock ? {} : false,
      horizontalRule: enableHorizontalRule ? {} : false,

      // Invariants required for general ProseMirror doc structures
      paragraph: {},
      listItem: {},
      hardBreak: {}
    })
  ];
}

/**
 * Factory to compile default TipTap extensions into executable modules.
 */
export function getCompiledDefaultExtensions(): any[] {
  // Use dynamic import to prevent circular dependency pathways at compile time
  const { getDefaultExtensions } = require("./registry");
  return getDefaultExtensions();
}
