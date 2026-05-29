import { NextResponse } from "next/server";
import { runSeoAnalysis } from "@/modules/seo/lib/seoRules";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, content, slug, focusKeyword } = body;

    const analysis = runSeoAnalysis({
      title: title || "",
      description: description || "",
      content: content || "",
      slug: slug || "",
      focusKeyword: focusKeyword || ""
    });

    // Extract failed checks to form optimization list
    const failedChecks = analysis.checks.filter(c => !c.passed);

    const optimizations = failedChecks.map(check => {
      let priority: "high" | "medium" | "low" = "low";
      if (check.scoreImpact >= 15) {
        priority = "high";
      } else if (check.scoreImpact >= 10) {
        priority = "medium";
      }

      return {
        id: check.id,
        name: check.name,
        issue: check.message,
        priority,
        actionItem: getActionItemRecommendation(check.id, focusKeyword)
      };
    });

    return NextResponse.json({
      score: analysis.score,
      totalOptimizationsNeeded: optimizations.length,
      optimizations
    });
  } catch (error: any) {
    console.error("[SEO Optimizer API] Optimization run failed:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during optimization scoring." },
      { status: 500 }
    );
  }
}

function getActionItemRecommendation(id: string, keyword: string): string {
  switch (id) {
    case "title_length":
      return "Edit your page title to keep it between 50 and 60 characters so it fits on Google search results pages.";
    case "desc_length":
      return "Refine your meta description to contain between 120 and 160 characters to summarize your post cleanly.";
    case "keyword_exists":
      return "Provide a target focus keyword or phrase that your audience is searching for online.";
    case "kw_in_title":
      return `Insert the focus keyword "${keyword}" near the beginning of your title.`;
    case "kw_in_desc":
      return `Add the focus keyword "${keyword}" to the meta description to explain the post topic to search bots.`;
    case "kw_in_slug":
      return `Edit your URL slug to include the focus keyword, e.g., using hyphens: "${keyword.toLowerCase().replace(/\s+/g, "-")}".`;
    case "word_count":
      return "Write more paragraphs of text. Aim for at least 600 words of comprehensive detail to attract search visibility.";
    case "headers_count":
      return "Ensure you have exactly one main H1 header (usually the title) and divide your content sections with H2/H3 headings.";
    case "kw_density":
      return `Adjust how often "${keyword}" appears. Try adding it to sentences naturally, aiming for about 1-2 times per 100 words.`;
    case "img_alts":
      return "Open image settings and add 'alt description' text containing keywords to help blind users and image search crawlers.";
    default:
      return "Review your content formatting settings.";
  }
}
