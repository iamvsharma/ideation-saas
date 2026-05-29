import { NextResponse } from "next/server";
import { generateMetaTags } from "@/modules/seo/lib/ai";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content, focusKeyword } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Missing required parameters: title and content are required." },
        { status: 400 }
      );
    }

    const meta = await generateMetaTags(title, content, focusKeyword || "");
    return NextResponse.json(meta);
  } catch (error: any) {
    console.error("[SEO Generate Meta API] Generation failed:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate metadata using AI." },
      { status: 500 }
    );
  }
}
