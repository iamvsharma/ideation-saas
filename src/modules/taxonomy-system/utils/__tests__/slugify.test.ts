import { slugify, createSlugifier } from "../slugify";

describe("slugify Utility", () => {
  it("should convert simple strings to lowercase and replace spaces with separator", () => {
    expect(slugify("Hello World")).toBe("hello-world");
    expect(slugify("  SaaS Platform  ")).toBe("saas-platform");
  });

  it("should handle null or undefined inputs gracefully by returning an empty string", () => {
    expect(slugify(null)).toBe("");
    expect(slugify(undefined)).toBe("");
  });

  it("should safely coerce non-string values into strings", () => {
    expect(slugify(12345)).toBe("12345");
    expect(slugify(true)).toBe("true");
  });

  it("should strip out all non-word symbols and punctuation in ASCII mode", () => {
    expect(slugify("Java?! 101")).toBe("java-101");
    expect(slugify("SEO-Friendly / Clean URLs")).toBe("seo-friendly-clean-urls");
  });

  it("should perform accent and diacritic normalization correctly", () => {
    expect(slugify("Café & Crème")).toBe("cafe-creme");
    expect(slugify("Naïve résumé")).toBe("naive-resume");
  });

  it("should deduplicate multiple consecutive separators and trim them from the ends", () => {
    expect(slugify("---hello---world---")).toBe("hello-world");
    expect(slugify("hello    world")).toBe("hello-world");
  });

  it("should support custom separators, casing retention, and max-length truncations", () => {
    // Custom separator
    expect(slugify("hello world", { separator: "_" })).toBe("hello_world");

    // Retain uppercase
    expect(slugify("Hello World", { lowercase: false })).toBe("Hello-World");

    // Truncate at maximum length boundary
    expect(slugify("this-is-a-very-long-category-slug-that-must-be-truncated", {
      maxLength: 15,
    })).toBe("this-is-a-very");
  });

  it("should strip localized Unicode letters if allowUnicode and transliterate are false, but preserve or transliterate them otherwise", () => {
    const cyrillicText = "привет мир"; // Cyrillic for "hello world"

    // 1. Stripped completely when transliteration is disabled and Unicode is disabled (leads to fallback)
    const resultDefault = slugify(cyrillicText, { transliterate: false, useCache: false });
    expect(resultDefault).toMatch(/^category-\d+/);

    // 2. Phonetic transliteration when Unicode is disabled but transliteration is active (default)
    const resultTranslit = slugify(cyrillicText, { useCache: false });
    expect(resultTranslit).toBe("privet-mir");

    // 3. Kept as original Cyrillic characters when allowUnicode is active
    const resultUnicode = slugify(cyrillicText, { allowUnicode: true, useCache: false });
    expect(resultUnicode).toBe("привет-мир");
  });

  it("should transliterate Greek characters phonetically in ASCII mode", () => {
    expect(slugify("Θεός", { useCache: false })).toBe("theos");
  });

  it("should provide an absolute safe fallback category string if the output becomes empty", () => {
    const emptyResult = slugify("?!?!?!?", { transliterate: false, useCache: false });
    expect(emptyResult).toMatch(/^category-\d+/);
  });

  it("should cache slug computations and yield identical results on repeat calls", () => {
    const text = "SaaS Platform Hot Path";
    
    // First compile (cold path)
    const slug1 = slugify(text, { useCache: true });
    
    // Second compile (hot path - cache hit)
    const slug2 = slugify(text, { useCache: true });
    
    expect(slug1).toBe("saas-platform-hot-path");
    expect(slug2).toBe(slug1);
  });

  it("should compile pre-configured slugifiers using the createSlugifier factory", () => {
    // Custom configured global bound slugifier
    const myCustomSlugify = createSlugifier({
      separator: "_",
      lowercase: false,
      maxLength: 10,
    });

    expect(myCustomSlugify("Hello World Test")).toBe("Hello_Worl");

    // Overriding bound slugifier options inline
    expect(myCustomSlugify("Hello World Test", { lowercase: true })).toBe("hello_worl");
  });
});
