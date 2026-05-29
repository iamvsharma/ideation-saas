import { NextResponse } from "next/server";
import { generateSchemaGraph } from "@/modules/seo/lib/ai";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, content, focusKeyword, slug } = body;

    if (!title || !content || !slug) {
      return NextResponse.json(
        { error: "Missing required parameters: title, content, and slug are required." },
        { status: 400 }
      );
    }

    const schema = await generateSchemaGraph(title, content, focusKeyword || "", slug);
    return NextResponse.json({ schema });
  } catch (error: any) {
    console.error("[SEO Generate Schema API] Schema builder failed:", error);
    return NextResponse.json(
      { error: error.message || "Failed to compile structured schema using AI." },
      { status: 500 }
    );
  }
}
