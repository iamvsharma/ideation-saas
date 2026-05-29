export interface SeoAnalysisInput {
  title: string;
  description: string;
  content: string; // HTML or rich text content
  slug: string;
  focusKeyword: string;
}

export interface SeoCheckResult {
  id: string;
  name: string;
  passed: boolean;
  scoreImpact: number;
  message: string;
  type: "basic" | "intermediate" | "advanced" | "expert";
}

export interface SeoAnalysisOutput {
  score: number;
  checks: SeoCheckResult[];
  keywordDensity: number;
  wordCount: number;
  readingTimeMin: number;
}

/**
 * Strips HTML tags to count words and analyze text content.
 */
export function stripHtml(html: string): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ");
}

/**
 * Counts occurrences of a keyword in text (case-insensitive).
 */
export function countKeyword(text: string, keyword: string): number {
  if (!text || !keyword) return 0;
  const escaped = keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
  const regex = new RegExp(`\\b${escaped}\\b`, "gi");
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

/**
 * Runs a comprehensive set of local SEO validations.
 */
export function runSeoAnalysis(input: SeoAnalysisInput): SeoAnalysisOutput {
  const { title = "", description = "", content = "", slug = "", focusKeyword = "" } = input;
  const textBody = stripHtml(content);
  
  // Word count & metrics
  const words = textBody.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const readingTimeMin = Math.max(1, Math.ceil(wordCount / 200));

  const keyword = focusKeyword.trim().toLowerCase();
  const checks: SeoCheckResult[] = [];

  // Helper to add checks
  const addCheck = (
    id: string,
    name: string,
    passed: boolean,
    scoreImpact: number,
    message: string,
    type: SeoCheckResult["type"]
  ) => {
    checks.push({ id, name, passed, scoreImpact, message, type });
  };

  // --- BASIC CHECKS ---
  
  // 1. Title Length
  const titleLen = title.length;
  addCheck(
    "title_length",
    "Title Length",
    titleLen >= 50 && titleLen <= 60,
    15,
    titleLen === 0
      ? "Title is missing."
      : titleLen < 50
      ? `Title is too short (${titleLen} chars). Aim for 50-60 chars.`
      : titleLen > 60
      ? `Title is too long (${titleLen} chars). Keep under 60 chars to avoid SERP clipping.`
      : "Title is optimized (50-60 chars).",
    "basic"
  );

  // 2. Meta Description Length
  const descLen = description.length;
  addCheck(
    "desc_length",
    "Meta Description Length",
    descLen >= 120 && descLen <= 160,
    15,
    descLen === 0
      ? "Meta description is missing."
      : descLen < 120
      ? `Description is too short (${descLen} chars). Add more details (aim for 120-160 chars).`
      : descLen > 160
      ? `Description is too long (${descLen} chars). Keep under 160 chars to avoid clipping.`
      : "Description is optimized (120-160 chars).",
    "basic"
  );

  // 3. Keyword Presence
  addCheck(
    "keyword_exists",
    "Focus Keyword",
    keyword.length > 0,
    10,
    keyword.length > 0
      ? `Focus keyword is set to "${focusKeyword}".`
      : "Set a focus keyword to target search terms.",
    "basic"
  );

  // --- INTERMEDIATE CHECKS ---

  if (keyword.length > 0) {
    // 4. Keyword in Title
    const kwInTitle = title.toLowerCase().includes(keyword);
    addCheck(
      "kw_in_title",
      "Keyword in Title",
      kwInTitle,
      15,
      kwInTitle
        ? "Focus keyword appears in the page title."
        : "Add your focus keyword to the page title.",
      "intermediate"
    );

    // 5. Keyword in Description
    const kwInDesc = description.toLowerCase().includes(keyword);
    addCheck(
      "kw_in_desc",
      "Keyword in Description",
      kwInDesc,
      10,
      kwInDesc
        ? "Focus keyword appears in the meta description."
        : "Add your focus keyword to the meta description.",
      "intermediate"
    );

    // 6. Keyword in Slug
    const cleanSlug = slug.toLowerCase().replace(/[-_]/g, " ");
    const kwInSlug = cleanSlug.includes(keyword) || slug.toLowerCase().includes(keyword.replace(/\s+/g, "-"));
    addCheck(
      "kw_in_slug",
      "Keyword in URL Slug",
      kwInSlug,
      10,
      kwInSlug
        ? "Focus keyword appears in the URL slug."
        : "Include your focus keyword in the page URL slug.",
      "intermediate"
    );
  } else {
    // Fallback default checks if no keyword
    addCheck("kw_in_title", "Keyword in Title", false, 0, "No focus keyword set.", "intermediate");
    addCheck("kw_in_desc", "Keyword in Description", false, 0, "No focus keyword set.", "intermediate");
    addCheck("kw_in_slug", "Keyword in URL Slug", false, 0, "No focus keyword set.", "intermediate");
  }

  // --- ADVANCED CHECKS ---

  // 7. Word Count
  addCheck(
    "word_count",
    "Content Length",
    wordCount >= 600,
    10,
    wordCount >= 600
      ? `Content length is great (${wordCount} words).`
      : `Content is too thin (${wordCount} words). Expand your post to at least 600 words for depth.`,
    "advanced"
  );

  // 8. Header Hierarchy (At least one H1, then H2s)
  const h1Count = (content.match(/<h1[^>]*>/gi) || []).length;
  const h2Count = (content.match(/<h2[^>]*>/gi) || []).length;
  addCheck(
    "headers_count",
    "Headings Structure",
    h1Count === 1 && h2Count >= 2,
    10,
    h1Count !== 1
      ? `Ensure there is exactly one H1 heading (found ${h1Count}).`
      : h2Count < 2
      ? `Found only ${h2Count} H2 headings. Add H2 headings to organize content.`
      : "Heading structure is solid (1 H1, multiple H2s).",
    "advanced"
  );

  // --- EXPERT CHECKS ---

  // 9. Keyword Density
  let density = 0;
  if (keyword.length > 0 && wordCount > 0) {
    const kwCount = countKeyword(textBody, keyword);
    density = parseFloat(((kwCount / wordCount) * 100).toFixed(2));
    const densityOk = density >= 0.5 && density <= 2.5;
    addCheck(
      "kw_density",
      "Keyword Density",
      densityOk,
      10,
      densityOk
        ? `Keyword density is optimized at ${density}% (${kwCount} matches).`
        : density < 0.5
        ? `Keyword density is too low (${density}%). Try mentioning "${focusKeyword}" more naturally.`
        : `Keyword density is too high (${density}%). Avoid keyword stuffing (aim for 0.5% - 2.5%).`,
      "expert"
    );
  } else {
    addCheck("kw_density", "Keyword Density", false, 0, "Set a keyword to analyze density.", "expert");
  }

  // 10. Image Alt Attributes
  const imgMatches = content.match(/<img[^>]*>/gi) || [];
  const imgWithAlt = imgMatches.filter(img => /alt\s*=\s*['"][^'"]+['"]/i.test(img));
  const hasImages = imgMatches.length > 0;
  const allImagesHaveAlt = hasImages && imgMatches.length === imgWithAlt.length;
  
  addCheck(
    "img_alts",
    "Image Alt Attributes",
    !hasImages || allImagesHaveAlt,
    5,
    !hasImages
      ? "No images found. Consider adding visual media to boost engagement."
      : allImagesHaveAlt
      ? "All images contain alt tags."
      : `Missing alt tags on ${imgMatches.length - imgWithAlt.length} out of ${imgMatches.length} images.`,
    "expert"
  );

  // Compute final score
  const passedImpactSum = checks.filter(c => c.passed).reduce((acc, c) => acc + c.scoreImpact, 0);
  const totalImpactSum = checks.reduce((acc, c) => acc + c.scoreImpact, 0);
  const score = totalImpactSum > 0 ? Math.round((passedImpactSum / totalImpactSum) * 100) : 0;

  return {
    score,
    checks,
    keywordDensity: density,
    wordCount,
    readingTimeMin
  };
}
