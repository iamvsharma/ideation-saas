import { getBaseExtensions, BaseExtensionsConfig } from "./default-extensions";
import { createHeadingExtension, HeadingExtensionConfig } from "./heading";
import { createParagraphExtension, ParagraphExtensionConfig } from "./paragraph";
import { createImageExtension, ImageExtensionConfig } from "./image";
import { createListExtensions, ListExtensionsConfig } from "./list";

export interface DefaultExtensionsConfig {
  /**
   * Toggle or customize StarterKit base options.
   */
  base?: BaseExtensionsConfig | boolean;

  /**
   * Toggle or customize headings options.
   */
  heading?: HeadingExtensionConfig | boolean;

  /**
   * Toggle or customize paragraphs options.
   */
  paragraph?: ParagraphExtensionConfig | boolean;

  /**
   * Toggle or customize images options.
   */
  image?: ImageExtensionConfig | boolean;

  /**
   * Toggle or customize lists options.
   */
  list?: ListExtensionsConfig | boolean;

  /**
   * dynamic third-party extensions to inject into the final array list.
   */
  customExtensions?: any[];
}

/**
 * Centralized registry orchestrator to resolve, configure, and combine all editor extensions.
 * 
 * Complies with Next.js SSR best practices by running purely on JSON configuration structures.
 * Allows turning specific blocks off entirely (e.g., heading: false) and accepts dynamic
 * extension inputs.
 */
export function getDefaultExtensions(config: DefaultExtensionsConfig = {}): any[] {
  const {
    base = {},
    heading = {},
    paragraph = {},
    image = {},
    list = {},
    customExtensions = []
  } = config;

  const compiled: any[] = [];

  // 1. Resolve base / StarterKit extensions
  if (base !== false) {
    const baseParams = typeof base === "boolean" ? {} : base;
    compiled.push(...getBaseExtensions(baseParams));
  }

  // 2. Resolve dynamic Headings
  if (heading !== false) {
    const headingParams = typeof heading === "boolean" ? {} : heading;
    compiled.push(createHeadingExtension(headingParams));
  }

  // 3. Resolve dynamic Paragraphs
  if (paragraph !== false) {
    const paragraphParams = typeof paragraph === "boolean" ? {} : paragraph;
    compiled.push(createParagraphExtension(paragraphParams));
  }

  // 4. Resolve dynamic Images
  if (image !== false) {
    const imageParams = typeof image === "boolean" ? {} : image;
    compiled.push(createImageExtension(imageParams));
  }

  // 5. Resolve Bullet, Ordered, and Task lists
  if (list !== false) {
    const listParams = typeof list === "boolean" ? {} : list;
    compiled.push(...createListExtensions(listParams));
  }

  // 6. Merge custom, session-specific extensions
  if (customExtensions && customExtensions.length > 0) {
    compiled.push(...customExtensions);
  }

  return compiled;
}
