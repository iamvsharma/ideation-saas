import { NextResponse } from "next/server";
import { runSeoAnalysis } from "@/modules/seo/lib/seoRules";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, content, slug, focusKeyword } = body;

    if (title === undefined || description === undefined || content === undefined) {
      return NextResponse.json(
        { error: "Missing required parameters: title, description, and content are required." },
        { status: 400 }
      );
    }

    const analysis = runSeoAnalysis({
      title,
      description,
      content,
      slug: slug || "",
      focusKeyword: focusKeyword || ""
    });

    return NextResponse.json(analysis);
  } catch (error: any) {
    console.error("[SEO Analyzer API] Analysis run failed:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during content analysis." },
      { status: 500 }
    );
  }
}
