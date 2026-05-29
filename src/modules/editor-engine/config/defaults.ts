import { EditorConfig } from "../types";

/**
 * Enterprise-grade safe defaults for the pluggable editor engine.
 * 
 * Complies with Next.js App Router and FSD guidelines:
 * 1. Fully static and serializable for safe transfer across server/client boundaries.
 * 2. Immutable pattern - all updates must be performed using spread overrides.
 * 3. Centralizes all defaults to avoid scattered magical constants across services.
 */
export const DEFAULT_EDITOR_CONFIG: EditorConfig = {
  placeholder: "Start writing...",
  autoSave: false,
  enableAutoSave: false,
  maxLength: 5000,
  readOnly: false,
  debounceTime: 300,
  enableHistory: true,
  enableCollaboration: false,
  initialContent: {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: []
      }
    ]
  }
};

export const EDITOR_LIMITS = {
  MAX_CHARACTER_COUNT: 100000,
  MAX_WORD_COUNT: 20000,
  MAX_HISTORY_DEPTH: 100
};
