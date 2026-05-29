import { create } from "zustand";
import { runSeoAnalysis, SeoCheckResult } from "../lib/seoRules";

export interface SerpPreviewItem {
  widthPx: number;
  maxPx: number;
  percentage: number;
  isTruncated: boolean;
  display: string;
}

export interface SerpPreviewState {
  title: SerpPreviewItem;
  description: SerpPreviewItem;
}

export interface SeoStoreState {
  // Input fields
  title: string;
  description: string;
  content: string;
  slug: string;
  focusKeyword: string;
  canonicalUrl: string;
  robotsMeta: string;

  // Analysis result
  score: number;
  checks: SeoCheckResult[];
  keywordDensity: number;
  wordCount: number;
  readingTimeMin: number;

  // SERP preview calculations (computed locally for performance)
  serpPreview: SerpPreviewState;

  // Async States
  isGeneratingMeta: boolean;
  isGeneratingSchema: boolean;
  jsonLdSchema: any;
  optimizations: Array<{
    id: string;
    name: string;
    issue: string;
    priority: "high" | "medium" | "low";
    actionItem: string;
  }>;

  // Actions
  updateField: (key: "title" | "description" | "content" | "slug" | "focusKeyword" | "canonicalUrl" | "robotsMeta", value: string) => void;
  setPostState: (state: {
    title: string;
    description: string;
    content: string;
    slug: string;
    focusKeyword: string;
    canonicalUrl?: string;
    robotsMeta?: string;
    jsonLdSchema?: any;
  }) => void;
  recalculate: () => void;
  generateMetaAI: () => Promise<void>;
  generateSchemaAI: () => Promise<void>;
  fetchOptimizations: () => Promise<void>;
}

// Local helper to calculate approximate pixel width for fast client-side rendering
function getApproxPixelWidth(str: string, isTitle: boolean): number {
  let width = 0;
  const factor = isTitle ? 9 : 7; // Average width multipliers for title vs desc
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === c.toUpperCase() && c !== c.toLowerCase()) {
      width += isTitle ? 11 : 9;
    } else if (c === " " || c === "." || c === ",") {
      width += 3;
    } else {
      width += factor;
    }
  }
  return width;
}

function computeSerpPreview(title: string, description: string): SerpPreviewState {
  const TITLE_MAX = 580;
  const DESC_MAX = 990;

  const tWidth = getApproxPixelWidth(title, true);
  const dWidth = getApproxPixelWidth(description, false);

  const tTruncated = tWidth > TITLE_MAX;
  const dTruncated = dWidth > DESC_MAX;

  let displayTitle = title;
  if (tTruncated) {
    let currentW = 0;
    let temp = "";
    for (let i = 0; i < title.length; i++) {
      const char = title[i];
      const w = (char === char.toUpperCase() && char !== char.toLowerCase()) ? 11 : (char === " " ? 3 : 9);
      if (currentW + w > TITLE_MAX - 15) {
        temp += "...";
        break;
      }
      temp += char;
      currentW += w;
    }
    displayTitle = temp;
  }

  let displayDesc = description;
  if (dTruncated) {
    let currentW = 0;
    let temp = "";
    for (let i = 0; i < description.length; i++) {
      const char = description[i];
      const w = (char === char.toUpperCase() && char !== char.toLowerCase()) ? 9 : (char === " " ? 3 : 7);
      if (currentW + w > DESC_MAX - 20) {
        temp += "...";
        break;
      }
      temp += char;
      currentW += w;
    }
    displayDesc = temp;
  }

  return {
    title: {
      widthPx: tWidth,
      maxPx: TITLE_MAX,
      percentage: Math.min(100, Math.round((tWidth / TITLE_MAX) * 100)),
      isTruncated: tTruncated,
      display: displayTitle
    },
    description: {
      widthPx: dWidth,
      maxPx: DESC_MAX,
      percentage: Math.min(100, Math.round((dWidth / DESC_MAX) * 100)),
      isTruncated: dTruncated,
      display: displayDesc
    }
  };
}

export const useSeoStore = create<SeoStoreState>((set, get) => ({
  title: "",
  description: "",
  content: "",
  slug: "",
  focusKeyword: "",
  canonicalUrl: "",
  robotsMeta: "index, follow",
  score: 0,
  checks: [],
  keywordDensity: 0,
  wordCount: 0,
  readingTimeMin: 1,
  serpPreview: computeSerpPreview("", ""),
  isGeneratingMeta: false,
  isGeneratingSchema: false,
  jsonLdSchema: null,
  optimizations: [],

  updateField: (key, value) => {
    set({ [key]: value });
    get().recalculate();
  },

  setPostState: (state) => {
    set({
      title: state.title,
      description: state.description,
      content: state.content,
      slug: state.slug,
      focusKeyword: state.focusKeyword,
      canonicalUrl: state.canonicalUrl || "",
      robotsMeta: state.robotsMeta || "index, follow",
      jsonLdSchema: state.jsonLdSchema || null
    });
    get().recalculate();
  },

  recalculate: () => {
    const { title, description, content, slug, focusKeyword } = get();
    
    // Run structural rules check
    const analysis = runSeoAnalysis({
      title,
      description,
      content,
      slug,
      focusKeyword
    });

    // Compute pixel width simulated values
    const serpPreview = computeSerpPreview(title, description);

    set({
      score: analysis.score,
      checks: analysis.checks,
      keywordDensity: analysis.keywordDensity,
      wordCount: analysis.wordCount,
      readingTimeMin: analysis.readingTimeMin,
      serpPreview
    });
  },

  generateMetaAI: async () => {
    const { title, content, focusKeyword } = get();
    if (!title || !content) return;

    set({ isGeneratingMeta: true });
    try {
      const res = await fetch("/api/seo/generate-meta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, focusKeyword })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.metaTitle && data.metaDescription) {
          set({
            title: data.metaTitle,
            description: data.metaDescription
          });
          get().recalculate();
        }
      }
    } catch (err) {
      console.error("[Zustand SEO Store] AI Meta generation failed:", err);
    } finally {
      set({ isGeneratingMeta: false });
    }
  },

  generateSchemaAI: async () => {
    const { title, content, focusKeyword, slug } = get();
    if (!title || !content || !slug) return;

    set({ isGeneratingSchema: true });
    try {
      const res = await fetch("/api/seo/generate-schema", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, focusKeyword, slug })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.schema) {
          set({ jsonLdSchema: data.schema });
        }
      }
    } catch (err) {
      console.error("[Zustand SEO Store] AI Schema compilation failed:", err);
    } finally {
      set({ isGeneratingSchema: false });
    }
  },

  fetchOptimizations: async () => {
    const { title, description, content, slug, focusKeyword } = get();
    try {
      const res = await fetch("/api/seo/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, content, slug, focusKeyword })
      });

      if (res.ok) {
        const data = await res.json();
        set({ optimizations: data.optimizations || [] });
      }
    } catch (err) {
      console.error("[Zustand SEO Store] Optimizations fetch failed:", err);
    }
  }
}));
