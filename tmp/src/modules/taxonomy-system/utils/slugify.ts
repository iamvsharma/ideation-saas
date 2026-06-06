/**
 * Configuration options to fine-tune slug generation behavior.
 */
export interface SlugifyOptions {
  /**
   * Separator char to replace spaces and invalid symbols.
   * @default "-"
   */
  separator?: string;

  /**
   * Convert string to lowercase.
   * @default true
   */
  lowercase?: boolean;

  /**
   * Max length restriction to prevent database column or URL path overflows.
   * @default 256
   */
  maxLength?: number;

  /**
   * Retain localized Unicode alphanumeric characters (useful for internationalized
   * non-Latin URLs, e.g., German umlauts or Cyrillic characters).
   * If false, non-ASCII letters are stripped or normalized.
   * @default false
   */
  allowUnicode?: boolean;

  /**
   * Transliterate non-Latin scripts (such as Cyrillic or Greek alphabets) into
   * their phonetic ASCII representations when allowUnicode is false.
   * Ensures high compatibility with systems that do not accept unicode in URLs.
   * @default true
   */
  transliterate?: boolean;

  /**
   * Enable a high-performance, memory-safe bounded cache (LRU eviction, max 500 entries)
   * to bypass regex execution on repeat category validations.
   * @default true
   */
  useCache?: boolean;
}

/**
 * Phonetic mapping dictionary for Cyrillic and Greek characters.
 * Ensures non-Latin characters can be transliterated into valid ASCII representations.
 */
const TRANSLITERATION_MAP: Record<string, string> = {
  // Cyrillic characters
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh",
  щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
  А: "A", Б: "B", В: "V", Г: "G", Д: "D", Е: "E", Ё: "Yo", Ж: "Zh", З: "Z",
  И: "I", Й: "Y", К: "K", Л: "L", М: "M", Н: "N", О: "O", П: "P", Р: "R",
  С: "S", Т: "T", У: "U", Ф: "F", Х: "Kh", Ц: "Ts", Ч: "Ch", Ш: "Sh",
  Щ: "Shch", Ъ: "", Ы: "Y", Ь: "", Э: "E", Ю: "Yu", Я: "Ya",
  // Greek characters
  α: "a", β: "b", γ: "g", δ: "d", ε: "e", ζ: "z", η: "h", θ: "th", ι: "i",
  κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", ς: "s",
  τ: "t", υ: "y", φ: "f", χ: "ch", ψ: "ps", ω: "o",
  Α: "A", Β: "B", Γ: "G", Δ: "D", Ε: "E", Ζ: "Z", Η: "H", Θ: "Th", Ι: "I",
  Κ: "K", Λ: "L", Μ: "M", Ν: "N", Ξ: "X", Ο: "O", Π: "P", Ρ: "R", Σ: "S",
  Τ: "T", Υ: "Y", Φ: "F", Χ: "Ch", Ψ: "Ps", Ω: "O",
};

// Bounded LRU memory cache configuration to optimize hot execution paths
const SLUG_CACHE = new Map<string, string>();
const MAX_CACHE_SIZE = 500;

const getCachedSlug = (key: string): string | undefined => {
  const val = SLUG_CACHE.get(key);
  if (val !== undefined) {
    // Push key to the end of Map insertion order to represent recent access
    SLUG_CACHE.delete(key);
    SLUG_CACHE.set(key, val);
    return val;
  }
  return undefined;
};

const setCachedSlug = (key: string, value: string): void => {
  if (SLUG_CACHE.size >= MAX_CACHE_SIZE) {
    // Evict least recently used (the first item in Map keys iterator)
    const firstKey = SLUG_CACHE.keys().next().value;
    if (firstKey !== undefined) {
      SLUG_CACHE.delete(firstKey);
    }
  }
  SLUG_CACHE.set(key, value);
};

/**
 * Enterprise-grade, internationalization-friendly SEO Slug Generator.
 * Converts any input safely into a URL-safe, clean slug.
 * 
 * Performance & Security Hardening:
 * 1. Safe parameter validation: guards against runtime null/undefined input crashes.
 * 2. Accent & Diacritic normalization: converts 'Café' to 'cafe' cleanly.
 * 3. Script Transliteration: translates Cyrillic and Greek phonetically to ASCII representations.
 * 4. Bounded LRU Caching: yields O(1) performance for repetitive inputs, saving server CPU cycles.
 * 5. Empty slug fallback: guarantees dynamic routing pages don't trigger blank path crashes.
 * 6. Maximum character limit safety boundaries.
 * 7. Unicode support for multi-language international routing contexts.
 * 
 * @param text - The raw input to transform
 * @param options - Custom separator, length, and casing configs
 * @returns A URL-safe slug string
 */
export const slugify = (text: unknown, options: SlugifyOptions = {}): string => {
  // 1. Guard against null, undefined, or empty/malformed inputs safely
  if (text === null || text === undefined) {
    return "";
  }

  // Coerce any input type safely to string
  let str = String(text).trim();
  if (!str) {
    return "";
  }

  const {
    separator = "-",
    lowercase = true,
    maxLength = 256,
    allowUnicode = false,
    transliterate = true,
    useCache = true,
  } = options;

  // 2. Resolve cache key incorporating configuration boundaries to prevent cross-config collisions
  const cacheKey = `${str}:${separator}:${lowercase}:${maxLength}:${allowUnicode}:${transliterate}`;
  if (useCache) {
    const cached = getCachedSlug(cacheKey);
    if (cached !== undefined) {
      return cached;
    }
  }

  // 3. Perform Unicode Normalization: split accented chars into base letters + diacritic combinations
  // e.g. "é" -> "e" + "\u0301"
  str = str.normalize("NFD");

  // 4. Remove combining diacritic marks to convert accented characters to ASCII equivalents
  str = str.replace(/[\u0300-\u036f]/g, "");

  // 5. Perform phonetic transliteration if target is non-Latin and ASCII mode is preferred
  if (!allowUnicode && transliterate) {
    let transliterated = "";
    for (let i = 0; i < str.length; i++) {
      const char = str[i];
      transliterated += TRANSLITERATION_MAP[char] !== undefined ? TRANSLITERATION_MAP[char] : char;
    }
    str = transliterated;
  }

  if (lowercase) {
    str = str.toLowerCase();
  }

  // 6. Perform RegExp replacement based on Unicode capability config
  if (allowUnicode) {
    // Preserve Unicode letters and numbers across languages using ES6 Unicode property escapes (\p{L}, \p{N})
    const cleanPattern = new RegExp(`[^\\p{L}\\p{N}\\s${separator}]+`, "gu");
    str = str.replace(cleanPattern, "");
  } else {
    // Standard ASCII cleanup: Replace non-word chars (except separator and spaces)
    str = str.replace(/[^a-zA-Z0-9\s-_]+/g, "");
  }

  // 7. Replace spaces and underscores with separator
  const spacePattern = new RegExp(`[\\s_]+`, "g");
  str = str.replace(spacePattern, separator);

  // 8. Deduplicate multiple separators (e.g. "a---b" -> "a-b")
  const escapedSeparator = separator.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
  const doubleSeparatorPattern = new RegExp(`${escapedSeparator}{2,}`, "g");
  str = str.replace(doubleSeparatorPattern, separator);

  // 9. Trim separator from start and end
  const trimStartPattern = new RegExp(`^${escapedSeparator}+`);
  const trimEndPattern = new RegExp(`${escapedSeparator}+$`);
  str = str.replace(trimStartPattern, "").replace(trimEndPattern, "");

  // 10. Truncate to maximum length safety boundary
  if (str.length > maxLength) {
    str = str.substring(0, maxLength);
    str = str.replace(trimEndPattern, "");
  }

  // 11. Absolute fallback: if regex results in empty string, provide default backup to prevent SSR routing crashes
  if (!str) {
    str = `category-${Date.now()}`;
  }

  // 12. Save compiled result to bounded LRU cache
  if (useCache) {
    setCachedSlug(cacheKey, str);
  }

  return str;
};

/**
 * Factory function to create a pre-configured slugifier with custom default options.
 * Reduces code repetition and keeps configuration centralized in large-scale SaaS environments.
 * 
 * @param defaultOptions - Fixed options applied to all slugify calls from the returned function
 * @returns A pre-bound slugify function
 */
export const createSlugifier = (
  defaultOptions: SlugifyOptions = {}
): ((text: unknown, options?: SlugifyOptions) => string) => {
  return (text: unknown, options: SlugifyOptions = {}): string => {
    return slugify(text, { ...defaultOptions, ...options });
  };
};
