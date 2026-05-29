import { EditorPlugin, EditorInstance } from "../types";

export interface SEOPluginConfig {
  /**
   * Target SEO focus keywords to scan.
   */
  targetKeywords?: string[];
  
  /**
   * Callback fired on every editor keystroke or content transaction shift.
   */
  onAnalysisUpdate?: (analysis: SEOAnalysisResult) => void;
}

export interface SEOAnalysisResult {
  wordCount: number;
  characterCount: number;
  readingTimeMinutes: number;
  keywordDensity: Record<string, number>;
  headingStructure: { level: number; text: string }[];
  seoScore: number;
  recommendations: string[];
}

/**
 * Real-time SEO Analysis Plugin for the pluggable editor engine.
 * 
 * Tracks structural document quality metrics (word counts, keyword densities,
 * reading times, heading outlines, dynamic score, and recommendations) headlessly.
 */
export function createSEOPlugin(config: SEOPluginConfig = {}): EditorPlugin {
  const { targetKeywords = [], onAnalysisUpdate } = config;

  const runAnalysis = (editor: EditorInstance) => {
    // 1. Compute text parameters (strip HTML nodes for a pure word array)
    const rawHTML = editor.getHTML() || "";
    const textOnly = rawHTML.replace(/<[^>]*>/g, " ");
    const words = textOnly.trim() ? textOnly.trim().split(/\s+/) : [];
    const wordCount = words.length;
    const characterCount = textOnly.replace(/\s/g, "").length;

    // 2. Average adult reading speed: 200 words per minute
    const readingTimeMinutes = Math.ceil(wordCount / 200);

    // 3. Keyword densities
    const density: Record<string, number> = {};
    if (targetKeywords.length > 0 && wordCount > 0) {
      targetKeywords.forEach(keyword => {
        const regex = new RegExp(`\\b${keyword}\\b`, "gi");
        const matches = textOnly.match(regex);
        const count = matches ? matches.length : 0;
        density[keyword] = parseFloat(((count / wordCount) * 100).toFixed(2));
      });
    }

    // 4. Extract headings structure directly from the JSON schema
    const json = editor.getJSON();
    const headings: { level: number; text: string }[] = [];

    if (json && json.content) {
      json.content.forEach((node: any) => {
        if (node.type === "heading" && node.attrs && node.content) {
          const headingText = node.content.map((c: any) => c.text || "").join("");
          headings.push({
            level: node.attrs.level,
            text: headingText
          });
        }
      });
    }

    // 5. Dynamic SEO Score and actionable recommendations
    let seoScore = 0;
    const recommendations: string[] = [];

    // Word Count weight: 40 points (Target: 300 words)
    if (wordCount >= 300) {
      seoScore += 40;
    } else {
      seoScore += Math.round((wordCount / 300) * 40);
      const remainingWords = 300 - wordCount;
      recommendations.push(`Content is brief (${wordCount} words). Add approximately ${remainingWords} more words to rank.`);
    }

    // Headings structure weight: 60 points
    const hasH1 = headings.some(h => h.level === 1);
    const hasH2 = headings.some(h => h.level === 2);

    if (hasH1) {
      seoScore += 30;
    } else {
      recommendations.push("Missing H1 heading. Add a primary document title at level 1.");
    }

    if (hasH2) {
      seoScore += 30;
    } else {
      recommendations.push("Missing H2 headings. Break up your sections using level 2 headings.");
    }

    // 6. Fire callback
    const analysis: SEOAnalysisResult = {
      wordCount,
      characterCount,
      readingTimeMinutes,
      keywordDensity: density,
      headingStructure: headings,
      seoScore,
      recommendations
    };

    if (onAnalysisUpdate) {
      onAnalysisUpdate(analysis);
    }
  };

  return {
    name: "seo-analyzer",
    onInit: (editor) => {
      runAnalysis(editor);
    },
    onUpdate: (editor) => {
      runAnalysis(editor);
    }
  };
}
