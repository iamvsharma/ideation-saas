import Image from "@tiptap/extension-image";

export interface ImageExtensionConfig {
  /**
   * Enables rendering semantic HTML5 <figure> and <figcaption> containers.
   * @default true
   */
  enableCaption?: boolean;

  /**
   * Tailwind or CSS class mappings applied to the <img> node.
   */
  className?: string;

  /**
   * Tailwind or CSS class mappings applied to the wrapping <figure> node.
   */
  figureClassName?: string;

  /**
   * Tailwind or CSS class mappings applied to the <figcaption> caption node.
   */
  captionClassName?: string;
}

/**
 * Creates a customized, strictly-typed Image extension for the pluggable editor.
 * 
 * Safe for Next.js App Router server compilation. Manages only ProseMirror AST structures
 * and completely isolates file-upload APIs or React interface components.
 */
export function createImageExtension(config: ImageExtensionConfig = {}) {
  const {
    enableCaption = true,
    className = "editor-image",
    figureClassName = "editor-image-figure",
    captionClassName = "editor-image-caption"
  } = config;

  return Image.extend({
    // Define and configure extra schema attributes for alignment, dimensioning, titles, and lazy loads
    addAttributes() {
      return {
        ...this.parent?.(),
        width: {
          default: null,
          renderHTML: (attributes) => {
            return attributes.width ? { width: attributes.width } : {};
          },
          parseHTML: (element) => element.getAttribute("width")
        },
        height: {
          default: null,
          renderHTML: (attributes) => {
            return attributes.height ? { height: attributes.height } : {};
          },
          parseHTML: (element) => element.getAttribute("height")
        },
        align: {
          default: "center",
          renderHTML: (attributes) => {
            return attributes.align ? { "data-align": attributes.align } : {};
          },
          parseHTML: (element) => element.getAttribute("data-align") || "center"
        },
        loading: {
          default: "lazy",
          renderHTML: (attributes) => {
            return { loading: attributes.loading || "lazy" };
          },
          parseHTML: (element) => element.getAttribute("loading") || "lazy"
        },
        title: {
          default: null,
          renderHTML: (attributes) => {
            return attributes.title ? { title: attributes.title } : {};
          },
          parseHTML: (element) => element.getAttribute("title")
        },
        caption: {
          default: null,
          renderHTML: (attributes) => {
            if (!enableCaption || !attributes.caption) return {};
            return { "data-caption": attributes.caption };
          },
          parseHTML: (element) => element.getAttribute("data-caption")
        }
      };
    },

    // Custom HTML element compiler supporting semantic <figure> wrappers
    renderHTML({ HTMLAttributes }) {
      const { src, alt, title, width, height, align, loading, caption } = HTMLAttributes;

      // Compile raw attributes belonging to <img>
      const imgAttrs: Record<string, any> = {
        src,
        alt,
        title,
        width,
        height,
        loading,
        class: [className, align ? `align-${align}` : ""].filter(Boolean).join(" ")
      };

      // Compile and wrap with figcaption when captions are active
      if (enableCaption && caption) {
        return [
          "figure",
          { 
            class: [figureClassName, align ? `align-${align}` : ""].filter(Boolean).join(" "),
            "data-align": align || "center"
          },
          ["img", imgAttrs],
          ["figcaption", { class: captionClassName }, caption]
        ];
      }

      // Revert to structural inline img tag if no caption exists
      return ["img", imgAttrs];
    }
  });
}
