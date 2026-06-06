import { EditorInstance } from "../../types";
import { 
  insertHeadingBlock, 
  insertParagraphBlock, 
  insertImageBlock, 
  insertDividerBlock, 
  insertEmbedBlock 
 } from "./execution";
 
 export type PlusCommandCategory = "text" | "media" | "embed" | "ai";
 
 export type CommandActionType = "direct" | "modal";
 
 export type CommandModalType = "image-upload" | "embed-url";
 
 export interface CommandModalConfig {
   type: CommandModalType;
 }
 
 export interface PreviewData {
   title: string;
   description?: string;
   thumbnail?: string;
   content?: string;
   meta?: Record<string, any>;
 }
 
 export interface PlusCommand {
   id: string;
   label: string;
   description: string;
   icon?: string;
   category: PlusCommandCategory;
   keywords?: string[];
   shortcut?: string;
   preview?: () => string;
  isAsync?: boolean;
  actionType?: CommandActionType;
  modal?: CommandModalConfig;
  generatePreview?: (input: any) => PreviewData | Promise<PreviewData>;
  action: (editor: EditorInstance) => void | Promise<void>;
  
  /**
   * --- TASK 9.2: Multi-Trigger Configuration ---
   * Specifies which trigger keys activate this command.
   * e.g., "/" triggers slash/text actions, and "+" triggers block insert items.
   * If omitted, defaults to both triggers.
   */
  triggers?: ("/" | "+")[];
}

export interface CommandCategory {
  id: string;
  label: string;
  icon?: string;
}

export const PLUS_COMMAND_CATEGORIES: CommandCategory[] = [
  {
    id: "text",
    label: "Text Blocks",
    icon: "text"
  },
  {
    id: "media",
    label: "Media & Files",
    icon: "media"
  },
  {
    id: "embed",
    label: "Embeds & Integrations",
    icon: "embed"
  },
  {
    id: "ai",
    label: "AI Assist Blocks",
    icon: "sparkles"
  }
];

export const DEFAULT_PLUS_COMMANDS: PlusCommand[] = [
  // ==========================================
  // 📝 1. TEXT BLOCKS
  // ==========================================
  {
    id: "paragraph",
    label: "Paragraph",
    description: "Start typing with plain body text",
    icon: "text",
    category: "text",
    keywords: ["paragraph", "text", "body", "plain"],
    shortcut: "Ctrl+Alt+0",
    action: (editor) => {
      insertParagraphBlock(editor);
    }
  },
  {
    id: "heading-1",
    label: "Heading 1",
    description: "Insert a large section title",
    icon: "h1",
    category: "text",
    keywords: ["h1", "title", "header", "large"],
    shortcut: "Ctrl+Alt+1",
    action: (editor) => {
      insertHeadingBlock(editor, 1);
    }
  },
  {
    id: "heading-2",
    label: "Heading 2",
    description: "Insert a medium section subtitle",
    icon: "h2",
    category: "text",
    keywords: ["h2", "subtitle", "header", "medium"],
    shortcut: "Ctrl+Alt+2",
    action: (editor) => {
      insertHeadingBlock(editor, 2);
    }
  },
  {
    id: "heading-3",
    label: "Heading 3",
    description: "Insert a small subsection heading",
    icon: "h3",
    category: "text",
    keywords: ["h3", "subheading", "header", "small"],
    shortcut: "Ctrl+Alt+3",
    action: (editor) => {
      insertHeadingBlock(editor, 3);
    }
  },
  {
    id: "blockquote",
    label: "Quote",
    description: "Insert a stylized quote block",
    icon: "quote",
    category: "text",
    keywords: ["quote", "blockquote", "citation"],
    shortcut: "Ctrl+Alt+Q",
    action: (editor) => {
      try {
        editor.execute("toggleBlockquote");
      } catch (err) {
        console.error("[BlockHelpers] Failed to toggle blockquote:", err);
      }
    }
  },
  {
    id: "divider",
    label: "Divider",
    description: "Insert a horizontal dividing rule",
    icon: "divider",
    category: "text",
    keywords: ["divider", "hr", "line", "rule"],
    shortcut: "Ctrl+Alt+D",
    action: (editor) => {
      insertDividerBlock(editor);
    }
  },

  // ==========================================
  // 🖼️ 2. MEDIA BLOCKS
  // ==========================================
  {
    id: "image",
    label: "Image Box",
    description: "Insert a high-resolution image placeholder",
    icon: "image",
    category: "media",
    keywords: ["image", "photo", "upload", "picture"],
    actionType: "modal",
    modal: {
      type: "image-upload"
    },
    generatePreview: (src: string) => ({
      title: "Image Upload Block",
      description: "Direct pixel preview of the dynamic source",
      thumbnail: src,
      meta: { type: "image" }
    }),
    action: (editor) => {
      const defaultSrc = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800";
      insertImageBlock(editor, defaultSrc, "Venture Placeholder");
    }
  },
  {
    id: "video",
    label: "Video Box",
    description: "Insert a streaming video placeholder node",
    icon: "video",
    category: "media",
    keywords: ["video", "embed", "player", "mp4"],
    action: (editor) => {
      try {
        editor.execute("setYoutubeVideo", { src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" });
      } catch {
        insertEmbedBlock(editor, "<div class='simulated-video-block p-4 border border-neutral-900 rounded bg-neutral-950 text-neutral-400 text-xs text-center'>🎥 YouTube Video Embed Placeholder</div>");
      }
    }
  },
  {
    id: "file",
    label: "File Attachment",
    description: "Insert a document attachment block link",
    icon: "file",
    category: "media",
    keywords: ["file", "attachment", "pdf", "download"],
    action: (editor) => {
      insertEmbedBlock(editor, '<div class="file-attachment-card p-3 my-2 border border-neutral-900 rounded-lg bg-neutral-950 flex items-center gap-2"><span class="text-emerald-500">📁</span> <a href="#" onClick="e => e.preventDefault()" class="text-neutral-200 hover:text-white font-medium text-sm">pitch_deck_v2.pdf</a> <span class="text-neutral-500 text-xs ml-auto">(4.2 MB)</span></div>');
    }
  },

  // ==========================================
  // 🔗 3. EMBED BLOCKS
  // ==========================================
  {
    id: "embed-youtube",
    label: "YouTube Embed",
    description: "Direct iframe embed of a YouTube clip",
    icon: "youtube",
    category: "embed",
    keywords: ["youtube", "video", "embed", "iframe"],
    actionType: "modal",
    modal: {
      type: "embed-url"
    },
    generatePreview: (url: string) => {
      let videoId = "dQw4w9WgXcQ";
      try {
        const urlObj = new URL(url);
        if (url.includes("youtu.be")) {
          videoId = urlObj.pathname.slice(1);
        } else {
          videoId = urlObj.searchParams.get("v") || videoId;
        }
      } catch {
        // Fallback
      }
      return {
        title: "YouTube Video Clip",
        description: `Direct embed resource: ${url}`,
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        meta: { videoId }
      };
    },
    action: (editor) => {
      try {
        editor.execute("setYoutubeVideo", { src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" });
      } catch {
        insertEmbedBlock(editor, "<iframe src='https://www.youtube.com/embed/dQw4w9WgXcQ' style='width: 100%; height: 360px; border: 0; border-radius: 8px;' title='YouTube Video'></iframe>");
      }
    }
  },
  {
    id: "embed-twitter",
    label: "Twitter / X",
    description: "Embed an interactive tweet box",
    icon: "twitter",
    category: "embed",
    keywords: ["twitter", "x", "social", "tweet"],
    action: (editor) => {
      insertEmbedBlock(editor, '<div class="simulated-tweet-card p-4 border border-neutral-900 rounded bg-neutral-950 text-xs text-neutral-400">🐦 Twitter/X Feed Block Embed <span class="text-neutral-600 block mt-1">@studio_venture</span></div>');
    }
  },
  {
    id: "embed-codepen",
    label: "CodePen",
    description: "Embed a live, styled CodePen preview canvas",
    icon: "codepen",
    category: "embed",
    keywords: ["codepen", "iframe", "embed", "code", "html"],
    action: (editor) => {
      insertEmbedBlock(editor, '<iframe src="https://codepen.io" style="width: 100%; height: 320px; border: 0; border-radius: 8px;" title="CodePen Embed" loading="lazy"></iframe>');
    }
  },

  // ==========================================
  // 🤖 4. AI BLOCKS
  // ==========================================
  {
    id: "ai-generate",
    label: "AI Generate Block",
    description: "Prompt neural modules to generate draft block layouts",
    icon: "sparkles",
    category: "ai",
    keywords: ["ai", "generate", "write", "copilot", "draft"],
    action: (editor) => {
      insertEmbedBlock(editor, '<div class="ai-generation-simulated p-4 border border-indigo-900/40 rounded-lg bg-indigo-950/20 text-xs text-indigo-200 flex flex-col gap-1"><div>🪄 <span class="font-semibold text-indigo-100">AI Assist:</span> Generating layout draft...</div><span class="text-neutral-500 italic">Configure neural prompts inside sidebars.</span></div>');
    }
  },
  {
    id: "ai-summarize",
    label: "AI Summarize",
    description: "Generate a dense, smart document overview card",
    icon: "sparkles",
    category: "ai",
    keywords: ["ai", "summarize", "tldr", "overview", "synopsis"],
    action: (editor) => {
      insertEmbedBlock(editor, '<div class="ai-summary-simulated p-4 border border-indigo-900/40 rounded-lg bg-indigo-950/20 text-xs text-indigo-200 flex flex-col gap-1"><div>📝 <span class="font-semibold text-indigo-100">AI Summary (TL;DR):</span></div><span class="text-neutral-400 italic">Select text blocks or save document to run synopsis scans.</span></div>');
    }
  },
  {
    id: "ai-rewrite",
    label: "AI Paragraph Refinement",
    description: "Instruct AI to rewrite or shift paragraph tones",
    icon: "sparkles",
    category: "ai",
    keywords: ["ai", "rewrite", "refine", "correct", "grammar"],
    action: (editor) => {
      insertEmbedBlock(editor, '<div class="ai-rewrite-simulated p-4 border border-indigo-900/40 rounded-lg bg-indigo-950/20 text-xs text-indigo-200 flex flex-col gap-1"><div>🔄 <span class="font-semibold text-indigo-100">AI Rewrite Prompt:</span></div><span class="text-neutral-400 italic">Select any text block and trigger prompt rewrites inside tools panel.</span></div>');
    }
  },
  {
    id: "toggle-bold",
    label: "Bold Text",
    description: "Format selection as bold weight text",
    icon: "bold",
    category: "text",
    keywords: ["bold", "strong", "weight"],
    triggers: ["/"],
    action: (editor) => {
      try {
        editor.execute("toggleBold");
      } catch (err) {
        console.error("Failed to toggle bold:", err);
      }
    }
  },
  {
    id: "toggle-italic",
    label: "Italic Text",
    description: "Format selection with italic formatting style",
    icon: "italic",
    category: "text",
    keywords: ["italic", "emphasis", "slant"],
    triggers: ["/"],
    action: (editor) => {
      try {
        editor.execute("toggleItalic");
      } catch (err) {
        console.error("Failed to toggle italic:", err);
      }
    }
  }
];

export function groupCommands(
  commands: PlusCommand[],
  categoriesList: CommandCategory[] = PLUS_COMMAND_CATEGORIES
): Record<string, PlusCommand[]> {
  const grouped: Record<string, PlusCommand[]> = {};
  categoriesList.forEach((cat) => {
    grouped[cat.id] = [];
  });
  commands.forEach((cmd) => {
    const categoryId = cmd.category;
    if (!grouped[categoryId]) {
      grouped[categoryId] = [];
    }
    grouped[categoryId].push(cmd);
  });
  return grouped;
}

/**
 * --- TASK 9.3: Inject Commands (Extensibility) ---
 * Resolves default command instances immutably.
 */
export function getDefaultCommands(): PlusCommand[] {
  return [...DEFAULT_PLUS_COMMANDS];
}

export interface CommandEngineConfig {
  commands?: PlusCommand[];
  categories?: CommandCategory[];
}

export interface CommandEngineRegistry {
  commands: PlusCommand[];
  categories: CommandCategory[];
}

/**
 * Pluggable registry initializer.
 * Merges defaults and injected external actions safely using immutable mappings.
 * Supports duplicate command overrides and custom category insertions.
 */
export function initCommandEngine(
  config: CommandEngineConfig = {}
): CommandEngineRegistry {
  const baseCommands = getDefaultCommands();
  const externalCommands = config.commands || [];

  // 1. Immutable Category Merger:
  const baseCategories = [...PLUS_COMMAND_CATEGORIES];
  const externalCategories = config.categories || [];
  const categoriesMap = new Map<string, CommandCategory>();

  baseCategories.forEach((cat) => categoriesMap.set(cat.id, cat));
  externalCategories.forEach((cat) => categoriesMap.set(cat.id, cat));
  const mergedCategories = Array.from(categoriesMap.values());

  // 2. Immutable Command Merger (Overrides base actions if matching IDs exist):
  const commandsMap = new Map<string, PlusCommand>();
  baseCommands.forEach((cmd) => commandsMap.set(cmd.id, cmd));
  externalCommands.forEach((cmd) => commandsMap.set(cmd.id, cmd));
  const mergedCommands = Array.from(commandsMap.values());

  return {
    commands: mergedCommands,
    categories: mergedCategories
  };
}
