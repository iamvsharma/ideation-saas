import { EditorPlugin, EditorInstance } from "../types";

export interface AIPluginConfig {
  /**
   * Callback fired when AI completes suggestions or generation.
   */
  onAIComplete?: (message: string) => void;
}

/**
 * AI Assistance Plugin for the pluggable editor engine.
 * 
 * Registers custom commands dynamically inside the editor engine context,
 * letting consumer tools trigger AI text generation or suggest content improvements.
 */
export function createAIPlugin(config: AIPluginConfig = {}): EditorPlugin {
  const { onAIComplete } = config;

  return {
    name: "ai-assistant",

    // Register custom commands dynamically inside the editor engine
    commands: {
      /**
       * AI-powered helper to suggest content improvements based on document state.
       */
      suggestImprovements: (editor: EditorInstance) => {
        const rawHTML = editor.getHTML() || "";
        const textOnly = rawHTML.replace(/<[^>]*>/g, " ").trim();
        
        let suggestion = "👍 Content structure looks solid! Consider adding some bold key terms.";
        
        if (textOnly.length === 0) {
          suggestion = "💡 The document is completely empty. Generate an outline first to kickstart writing!";
        } else if (textOnly.length < 100) {
          suggestion = "💡 The document is very brief. Expand your value proposition with concrete core features.";
        }

        if (onAIComplete) {
          onAIComplete(suggestion);
        }
        return true;
      },

      /**
       * AI-powered mock text generator.
       */
      generateText: (editor: EditorInstance) => {
        const mockAIOutput = "✨ Elite Venture Studio: Zero-Touch SaaS incubator accelerating product development via headless developer APIs.";
        editor.execute("insertContent", mockAIOutput);
        
        if (onAIComplete) {
          onAIComplete("AI text successfully generated and inserted.");
        }
        return true;
      }
    }
  };
}
