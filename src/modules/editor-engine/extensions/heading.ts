import Heading from "@tiptap/extension-heading";
import { Plugin, PluginKey } from "@tiptap/pm/state";

export interface HeadingExtensionConfig {
  /**
   * Restrict headings to specific levels.
   * @default [1, 2, 3]
   */
  levels?: Array<1 | 2 | 3 | 4 | 5 | 6>;

  /**
   * HTML attributes to apply when rendering headings.
   */
  HTMLAttributes?: Record<string, any>;

  /**
   * Custom Tailwind or CSS class mappings for each heading level.
   * E.g. { 1: "font-bold text-3xl", 2: "font-bold text-xl" }
   */
  classNames?: Record<number, string>;

  /**
   * Automatically generate slugified IDs for anchor links and SEO compatibility.
   * @default true
   */
  generateId?: boolean;
}

/**
 * Creates a customized, strictly-typed Heading extension for the pluggable editor.
 * 
 * Safe for Next.js SSR since it works entirely on ProseMirror schema transactions
 * rather than DOM query selectors.
 */
export function createHeadingExtension(config: HeadingExtensionConfig = {}) {
  const {
    levels = [1, 2, 3],
    HTMLAttributes = {},
    classNames = {},
    generateId = true
  } = config;

  return Heading.extend({
    // Define the custom levels list
    addOptions() {
      return {
        ...this.parent?.(),
        levels,
        HTMLAttributes: {
          ...this.parent?.().HTMLAttributes,
          ...HTMLAttributes
        }
      };
    },

    // Inject custom class attributes and ID anchors dynamically
    addAttributes() {
      return {
        ...this.parent?.(),
        class: {
          default: null,
          renderHTML: (attributes) => {
            const level = attributes.level as number;
            const levelClass = classNames[level] || "";
            return levelClass ? { class: levelClass } : {};
          },
          parseHTML: (element) => element.getAttribute("class")
        },
        id: {
          default: null,
          renderHTML: (attributes) => {
            if (!generateId) return {};
            return attributes.id ? { id: attributes.id } : {};
          },
          parseHTML: (element) => element.getAttribute("id")
        }
      };
    },

    // Injects a ProseMirror plugin to safely auto-slugify headers during transactions
    addProseMirrorPlugins() {
      if (!generateId) return [];

      return [
        new Plugin({
          key: new PluginKey("heading-anchor-slugify"),
          appendTransaction(transactions, oldState, newState) {
            // Only process transactions that altered document node structures
            const hasDocChanged = transactions.some(tr => tr.docChanged);
            if (!hasDocChanged) return;

            const transform = newState.tr;
            let modified = false;

            // Traverse current document nodes
            newState.doc.descendants((node, pos) => {
              if (node.type.name === "heading") {
                const text = node.textContent;
                
                // Formulate a clean, SEO-friendly slug
                const expectedSlug = text
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9\s-]/g, "") // Keep alphanumeric characters, spaces, and hyphens
                  .replace(/\s+/g, "-")         // Collapse whitespaces into single hyphens
                  .replace(/-+/g, "-")          // Collapse consecutive hyphens
                  .slice(0, 100);               // Restrict slug length to 100 chars

                // Set node attribute only if id was updated
                if (node.attrs.id !== expectedSlug && expectedSlug) {
                  transform.setNodeAttribute(pos, "id", expectedSlug);
                  modified = true;
                } else if (!expectedSlug && node.attrs.id) {
                  // Clear anchor ID if heading is empty
                  transform.setNodeAttribute(pos, "id", null);
                  modified = true;
                }
              }
            });

            return modified ? transform : null;
          }
        })
      ];
    }
  });
}
