import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";

export interface ListExtensionsConfig {
  /**
   * Enable standard bullet list block.
   * @default true
   */
  enableBulletList?: boolean;

  /**
   * Enable ordered list block.
   * @default true
   */
  enableOrderedList?: boolean;

  /**
   * Enable checklist / task list block.
   * @default true
   */
  enableTaskList?: boolean;

  /**
   * Tailwind or CSS class mappings applied to <ul> elements for bullet lists.
   */
  bulletListClassName?: string;

  /**
   * Tailwind or CSS class mappings applied to <ol> elements for ordered lists.
   */
  orderedListClassName?: string;

  /**
   * Tailwind or CSS class mappings applied to <ul> elements for checklist wrappers.
   */
  taskListClassName?: string;

  /**
   * Tailwind or CSS class mappings applied to checklist item <li> tags.
   */
  taskItemClassName?: string;

  /**
   * Custom styling applied to nested lists for visual indentation.
   */
  nestedListClassName?: string;
}

/**
 * Reusable, framework-agnostic factory function to compile dynamic list extensions.
 * 
 * Safe for Next.js App Router server compiling. Maintains strictly modular, UI-agnostic
 * ProseMirror declarations and delegates checkbox clicks to native editor commands.
 */
export function createListExtensions(config: ListExtensionsConfig = {}): any[] {
  const {
    enableBulletList = true,
    enableOrderedList = true,
    enableTaskList = true,
    bulletListClassName = "editor-bullet-list",
    orderedListClassName = "editor-ordered-list",
    taskListClassName = "editor-task-list",
    taskItemClassName = "editor-task-item",
    nestedListClassName = "editor-nested-list"
  } = config;

  const extensions: any[] = [];

  // 1. Inject standard ListItem (required for both bullet and ordered lists parsing)
  extensions.push(
    ListItem.extend({
      addAttributes() {
        return {
          ...this.parent?.(),
          class: {
            default: null,
            renderHTML: (attributes) => {
              // Custom list items inherit container class structures
              return attributes.class ? { class: attributes.class } : {};
            },
            parseHTML: (element) => element.getAttribute("class")
          }
        };
      }
    })
  );

  // 2. Configure Bullet Lists
  if (enableBulletList) {
    extensions.push(
      BulletList.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            class: {
              default: bulletListClassName,
              renderHTML: (attributes) => {
                // If nested list, apply custom padding indent classes
                const classList = [bulletListClassName, attributes.class].filter(Boolean).join(" ");
                return classList ? { class: classList } : {};
              },
              parseHTML: (element) => element.getAttribute("class") || bulletListClassName
            }
          };
        }
      })
    );
  }

  // 3. Configure Ordered Lists
  if (enableOrderedList) {
    extensions.push(
      OrderedList.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            class: {
              default: orderedListClassName,
              renderHTML: (attributes) => {
                const classList = [orderedListClassName, attributes.class].filter(Boolean).join(" ");
                return classList ? { class: classList } : {};
              },
              parseHTML: (element) => element.getAttribute("class") || orderedListClassName
            }
          };
        }
      })
    );
  }

  // 4. Configure Task Checklist Lists
  if (enableTaskList) {
    extensions.push(
      TaskList.extend({
        addAttributes() {
          return {
            ...this.parent?.(),
            class: {
              default: taskListClassName,
              renderHTML: (attributes) => {
                const classList = [taskListClassName, attributes.class].filter(Boolean).join(" ");
                return classList ? { class: classList } : {};
              },
              parseHTML: (element) => element.getAttribute("class") || taskListClassName
            }
          };
        }
      }),
      TaskItem.configure({
        nested: true, // Support task item nesting
        HTMLAttributes: {
          class: taskItemClassName
        }
      })
    );
  }

  return extensions;
}
