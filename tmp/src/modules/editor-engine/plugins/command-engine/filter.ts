import { PlusCommand } from "./registry";

export type SearchStrategy = "basic" | "fuzzy";

/**
 * High-performance, lightweight search filter for commands matching active trigger scopes.
 */
export function filterPlusCommands(
  query: string,
  commands: PlusCommand[],
  activeTrigger: "/" | "+" | null = null
): PlusCommand[] {
  let matched = commands;

  if (activeTrigger) {
    matched = commands.filter((cmd) => {
      if (cmd.triggers) {
        return cmd.triggers.includes(activeTrigger);
      }
      return true; // If triggers omitted, default to supporting all triggers
    });
  }

  const normalizedQuery = query.trim().toLowerCase();
  
  if (normalizedQuery === "") {
    return matched;
  }

  return matched.filter((cmd) => {
    if (cmd.label.toLowerCase().includes(normalizedQuery)) {
      return true;
    }
    if (cmd.description.toLowerCase().includes(normalizedQuery)) {
      return true;
    }
    if (cmd.keywords && cmd.keywords.some((keyword) => keyword.toLowerCase().includes(normalizedQuery))) {
      return true;
    }
    if (cmd.id.toLowerCase().includes(normalizedQuery)) {
      return true;
    }
    return false;
  });
}

/**
 * Basic search filtering checks. Peeks inside both command labels and keywords list.
 */
export function filterCommands(
  query: string,
  commands: PlusCommand[],
  activeTrigger: "/" | "+" | null = null
): PlusCommand[] {
  let matched = commands;

  if (activeTrigger) {
    matched = commands.filter((cmd) => {
      if (cmd.triggers) {
        return cmd.triggers.includes(activeTrigger);
      }
      return true; // If triggers omitted, default to supporting all triggers
    });
  }

  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === "") {
    return matched;
  }

  return matched.filter((cmd) => {
    const labelMatch = cmd.label.toLowerCase().includes(normalizedQuery);
    const keywordMatch = cmd.keywords
      ? cmd.keywords.some((keyword) => keyword.toLowerCase().includes(normalizedQuery))
      : false;

    return labelMatch || keywordMatch;
  });
}

/**
 * Groups commands by their categories (e.g. text, media, embed, ai).
 * ONLY includes categories containing results.
 */
export function groupCommandsByCategory(
  commands: PlusCommand[]
): Record<string, PlusCommand[]> {
  const grouped: Record<string, PlusCommand[]> = {};

  commands.forEach((cmd) => {
    const category = cmd.category;
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(cmd);
  });

  return grouped;
}

/**
 * Sorts filtered commands based on direct relevance.
 * Deterministic relevance tier sorting:
 * Score 4: Exact match (label === query)
 * Score 3: Starts with match (label.startsWith(query))
 * Score 2: Partial match (label.includes(query))
 * Score 1: Metadata match (keywords.includes(query))
 * Score 0: Fallback to original order
 */
export function rankCommands(
  query: string,
  commands: PlusCommand[]
): PlusCommand[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === "") {
    return commands;
  }

  const scored = commands.map((cmd, index) => {
    let score = 0;
    const labelLower = cmd.label.toLowerCase();

    if (labelLower === normalizedQuery) {
      score = 4;
    } else if (labelLower.startsWith(normalizedQuery)) {
      score = 3;
    } else if (labelLower.includes(normalizedQuery)) {
      score = 2;
    } else if (cmd.keywords && cmd.keywords.some((kw) => kw.toLowerCase().includes(normalizedQuery))) {
      score = 1;
    }

    return { cmd, score, index };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.index - b.index;
  });

  return scored.map((item) => item.cmd);
}

/**
 * Pluggable search strategy router supporting active triggers.
 */
export function searchCommands(
  query: string,
  commands: PlusCommand[],
  strategy: SearchStrategy = "basic",
  activeTrigger: "/" | "+" | null = null
): PlusCommand[] {
  if (strategy === "fuzzy") {
    console.warn("[CommandSearch] Fuzzy strategy selected. Falling back to basic (lazy-loaded Fuse.js is pending).");
  }

  const filtered = filterCommands(query, commands, activeTrigger);
  const ranked = rankCommands(query, filtered);

  return ranked;
}
