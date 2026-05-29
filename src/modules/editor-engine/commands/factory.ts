import { EditorInstance, EditorCommands } from "../types";
import { toggleBold, toggleItalic, toggleStrike, clearFormatting } from "./formatting";
import { insertLink, removeLink, insertImage, insertHorizontalRule, insertList } from "./insert";
import { setHeading, setParagraph, toggleBulletList, toggleOrderedList, toggleTaskList } from "./block";

/**
 * Reusable, pure factory function to instantiate and bind all text manipulation,
 * block insertion, and custom plugin commands to a specific EditorInstance.
 * 
 * Complies with Next.js App Router requirements:
 * 1. Supports multiple concurrent editor instances by avoiding global references or singletons.
 * 2. Fully client-safe and server-safe (completely headless execution).
 * 3. 100% testable via standard mocking of the EditorInstance contract.
 */
export function createCommands(editor: EditorInstance, plugins: any[] = []): EditorCommands {
  const baseCommands: EditorCommands = {
    text: {
      toggleBold: () => toggleBold(editor),
      toggleItalic: () => toggleItalic(editor),
      toggleStrike: () => toggleStrike(editor),
      clearFormatting: () => clearFormatting(editor)
    },
    insert: {
      insertLink: (url: string) => insertLink(editor, url),
      removeLink: () => removeLink(editor),
      insertImage: (src: string, alt?: string, title?: string, caption?: string) => 
        insertImage(editor, src, alt, title, caption),
      insertHorizontalRule: () => insertHorizontalRule(editor),
      insertList: (type: "bullet" | "ordered" | "task") => insertList(editor, type)
    },
    block: {
      setHeading: (level: 1 | 2 | 3 | 4 | 5 | 6) => setHeading(editor, level),
      setParagraph: () => setParagraph(editor),
      toggleBulletList: () => toggleBulletList(editor),
      toggleOrderedList: () => toggleOrderedList(editor),
      toggleTaskList: () => toggleTaskList(editor)
    }
  };

  // Merge plugin custom commands under their namespace groups (e.g. commands.ai-assistant.refineContent())
  plugins.forEach(plugin => {
    if (plugin && plugin.commands) {
      Object.keys(plugin.commands).forEach(commandName => {
        const commandFn = plugin.commands[commandName];
        if (typeof commandFn === "function") {
          const groupName = plugin.name || "plugin-custom";
          if (!baseCommands[groupName]) {
            baseCommands[groupName] = {};
          }
          baseCommands[groupName][commandName] = (...args: any[]) => commandFn(editor, ...args);
        }
      });
    }
  });

  return baseCommands;
}
