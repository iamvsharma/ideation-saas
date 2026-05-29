import { EditorInstance, EditorCommands } from "../../types";
import { filterCommands } from "./filter";

export interface SlashCommand {
  /**
   * Unique command identifier (e.g. "heading-1", "insert-image").
   */
  id: string;

  /**
   * Display label shown inside the suggestion list (e.g. "Heading 1").
   */
  label: string;

  /**
   * Explanatory helper text describing what the action does.
   */
  description: string;

  /**
   * Dynamic search keywords to match fuzzy typing inputs (e.g. ["h1", "title", "header"]).
   */
  keywords?: string[];

  /**
   * Optional helper icon visual token (e.g. "HeadingIcon", "ImageIcon").
   */
  iconName?: string;

  /**
   * Headless action handler triggered when selecting the command.
   * Maps directly to compiled editor formatting/insertion commands with headless execution.
   */
  action: (editor: EditorInstance, commands?: EditorCommands) => void;
}

/**
 * Extensible Registry Manager for Slash Commands.
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Dynamic registrations - lets external plugins hook custom commands dynamically.
 * 2. Unregistered capability - cleans up hot-swapped plugins to protect against memory leaks.
 * 3. High-performance index search - filters matches against IDs, labels, descriptions, and keywords.
 */
export class SlashCommandRegistry {
  private commands: Map<string, SlashCommand> = new Map();

  constructor(initialCommands: SlashCommand[] = []) {
    initialCommands.forEach(cmd => this.register(cmd));
  }

  /**
   * Registers a single unique slash command.
   * Returns false if the ID conflicts to prevent namespaces collision.
   */
  register(command: SlashCommand): boolean {
    if (this.commands.has(command.id)) {
      console.warn(`[SlashCommandRegistry] Duplicate command ID conflict skipped: "${command.id}"`);
      return false;
    }
    this.commands.set(command.id, command);
    return true;
  }

  /**
   * Dynamically unregisters a command ID (safe plugin unmount helper).
   */
  unregister(id: string): boolean {
    return this.commands.delete(id);
  }

  /**
   * Fetches all actively registered slash commands.
   */
  getAll(): SlashCommand[] {
    return Array.from(this.commands.values());
  }

  /**
   * Performs real-time fuzzy keyword matches to filter the active drop-down menu.
   */
  search(query: string): SlashCommand[] {
    return filterCommands(query, this.getAll());
  }
}

/**
 * Standard default slash commands library mapped directly to high-fidelity editor actions.
 */
export const DEFAULT_SLASH_COMMANDS: SlashCommand[] = [
  {
    id: "heading-1",
    label: "Heading 1",
    description: "Insert a large section title",
    keywords: ["h1", "title", "header", "large"],
    iconName: "h1",
    action: (editor, commands) => {
      if (commands && commands.block?.setHeading) {
        commands.block.setHeading(1);
      } else {
        editor.execute("setHeading", { level: 1 });
      }
    }
  },
  {
    id: "heading-2",
    label: "Heading 2",
    description: "Insert a medium section subtitle",
    keywords: ["h2", "subtitle", "header", "medium"],
    iconName: "h2",
    action: (editor, commands) => {
      if (commands && commands.block?.setHeading) {
        commands.block.setHeading(2);
      } else {
        editor.execute("setHeading", { level: 2 });
      }
    }
  },
  {
    id: "heading-3",
    label: "Heading 3",
    description: "Insert a small subsection heading",
    keywords: ["h3", "subheading", "header", "small"],
    iconName: "h3",
    action: (editor, commands) => {
      if (commands && commands.block?.setHeading) {
        commands.block.setHeading(3);
      } else {
        editor.execute("setHeading", { level: 3 });
      }
    }
  },
  {
    id: "image",
    label: "Image",
    description: "Insert an image placeholder box",
    keywords: ["image", "img", "photo", "picture"],
    iconName: "image",
    action: (editor, commands) => {
      const defaultSrc = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800";
      if (commands && commands.insert?.insertImage) {
        commands.insert.insertImage(defaultSrc, "Venture Placeholder Image");
      } else {
        editor.execute("setImage", { src: defaultSrc, alt: "Venture Placeholder" });
      }
    }
  },
  {
    id: "bullet-list",
    label: "Bullet List",
    description: "Create a simple bulleted list",
    keywords: ["ul", "list", "bullet", "unordered"],
    iconName: "bullet-list",
    action: (editor, commands) => {
      if (commands && commands.block?.toggleBulletList) {
        commands.block.toggleBulletList();
      } else {
        editor.execute("toggleBulletList");
      }
    }
  },
  {
    id: "ordered-list",
    label: "Ordered List",
    description: "Create a list with numbering",
    keywords: ["ol", "list", "number", "ordered"],
    iconName: "ordered-list",
    action: (editor, commands) => {
      if (commands && commands.block?.toggleOrderedList) {
        commands.block.toggleOrderedList();
      } else {
        editor.execute("toggleOrderedList");
      }
    }
  },
  {
    id: "blockquote",
    label: "Quote",
    description: "Insert a styled quote block",
    keywords: ["quote", "blockquote", "citation"],
    iconName: "quote",
    action: (editor) => {
      editor.execute("toggleBlockquote");
    }
  },
  {
    id: "divider",
    label: "Divider",
    description: "Insert a horizontal dividing rule",
    keywords: ["divider", "hr", "line", "rule"],
    iconName: "divider",
    action: (editor, commands) => {
      if (commands && commands.insert?.insertHorizontalRule) {
        commands.insert.insertHorizontalRule();
      } else {
        editor.execute("insertHorizontalRule");
      }
    }
  }
];
