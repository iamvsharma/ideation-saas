import { SlashCommand } from "./registry";

/**
 * Pure, high-performance utility to filter and sort slash commands based on a case-insensitive query.
 * 
 * Complies with FSD and FSD-clean boundaries:
 * 1. Exact matches (exact label/id equality) are sorted first to provide immediate utility.
 * 2. Prefix matches (starts-with) are sorted second to prioritize predictable autocomplete.
 * 3. Partial keyword matches are returned last.
 * 4. Extensible to connect Fuse.js or structural fuzzy searching libraries in the future.
 */
export function filterCommands(query: string, commands: SlashCommand[]): SlashCommand[] {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) {
    return commands;
  }

  // 1. Filter commands that match the search parameters
  const matched = commands.filter(cmd => {
    const matchId = cmd.id.toLowerCase().includes(cleanQuery);
    const matchLabel = cmd.label.toLowerCase().includes(cleanQuery);
    const matchDesc = cmd.description.toLowerCase().includes(cleanQuery);
    const matchKeywords = cmd.keywords?.some(kw => kw.toLowerCase().includes(cleanQuery)) ?? false;

    return matchId || matchLabel || matchDesc || matchKeywords;
  });

  // 2. Sort results: exact matches -> prefix matches -> partial keyword matches
  return matched.sort((a, b) => {
    const aLabelLower = a.label.toLowerCase();
    const bLabelLower = b.label.toLowerCase();
    const aIdLower = a.id.toLowerCase();
    const bIdLower = b.id.toLowerCase();

    // A. Check exact matches
    const aExact = aLabelLower === cleanQuery || aIdLower === cleanQuery;
    const bExact = bLabelLower === cleanQuery || bIdLower === cleanQuery;
    if (aExact && !bExact) return -1;
    if (!aExact && bExact) return 1;

    // B. Check prefix matches (starts with query)
    const aPrefix = aLabelLower.startsWith(cleanQuery) || aIdLower.startsWith(cleanQuery);
    const bPrefix = bLabelLower.startsWith(cleanQuery) || bIdLower.startsWith(cleanQuery);
    if (aPrefix && !bPrefix) return -1;
    if (!aPrefix && bPrefix) return 1;

    // C. Keep original ordering (preserves keyword/ID priorities)
    return 0;
  });
}
