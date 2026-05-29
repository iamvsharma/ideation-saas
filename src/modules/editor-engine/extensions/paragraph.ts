import Paragraph from "@tiptap/extension-paragraph";

export interface ParagraphExtensionConfig {
  /**
   * Default Tailwind or CSS classes to apply to every paragraph block.
   * E.g. "text-neutral-300 leading-relaxed mb-4"
   */
  className?: string;

  /**
   * HTML attributes to apply when rendering paragraphs.
   */
  HTMLAttributes?: Record<string, any>;

  /**
   * Custom line-height value applied as inline styles.
   * E.g. "1.6", "relaxed", "2"
   */
  lineSpacing?: string;
}

/**
 * Creates a customized, strictly-typed Paragraph extension for the pluggable editor.
 * 
 * Safe for Next.js SSR and hydration cycles since it generates pure element schema
 * specifications with no runtime browser side-effects.
 */
export function createParagraphExtension(config: ParagraphExtensionConfig = {}) {
  const {
    className = "",
    HTMLAttributes = {},
    lineSpacing = ""
  } = config;

  return Paragraph.extend({
    // Define the custom options
    addOptions() {
      return {
        ...this.parent?.(),
        HTMLAttributes: {
          ...this.parent?.().HTMLAttributes,
          ...HTMLAttributes
        }
      };
    },

    // Inject class names and custom line heights cleanly into schema attributes
    addAttributes() {
      return {
        ...this.parent?.(),
        class: {
          default: className || null,
          renderHTML: (attributes) => {
            const classList = [className, attributes.class].filter(Boolean).join(" ");
            return classList ? { class: classList } : {};
          },
          parseHTML: (element) => element.getAttribute("class")
        },
        style: {
          default: null,
          renderHTML: (attributes) => {
            const styles: string[] = [];
            
            // Add custom line height if defined
            if (lineSpacing) {
              styles.push(`line-height: ${lineSpacing}`);
            }

            // Keep compatibility if inline style is already present
            if (attributes.style) {
              styles.push(attributes.style);
            }

            return styles.length > 0 ? { style: styles.join("; ") } : {};
          },
          parseHTML: (element) => element.getAttribute("style")
        }
      };
    }
  });
}
