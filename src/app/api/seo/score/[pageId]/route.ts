import { NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { blogPostsTable, seoSettingsTable } from "@/modules/blog/db/schema";
import { eq } from "drizzle-orm";
import { runSeoAnalysis } from "@/modules/seo/lib/seoRules";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ pageId: string }> }
) {
  try {
    const { pageId } = await params;

    if (!pageId) {
      return NextResponse.json(
        { error: "Page ID parameter is required." },
        { status: 400 }
      );
    }

    // 1. Fetch the post from database
    const post = await db.query.blogPostsTable.findFirst({
      where: eq(blogPostsTable.id, pageId)
    });

    if (!post) {
      return NextResponse.json(
        { error: "Requested blog post does not exist." },
        { status: 404 }
      );
    }

    // 2. Fetch the corresponding SEO settings
    let seoSettings = await db.query.seoSettingsTable.findFirst({
      where: eq(seoSettingsTable.pageId, pageId)
    });

    // Fallback: create empty settings if none exist
    if (!seoSettings) {
      const newSettings = await db.insert(seoSettingsTable)
        .values({
          pageId,
          metaTitle: post.title,
          metaDescription: post.excerpt || "",
          robotsMeta: "index, follow",
          seoScore: 0
        })
        .returning();
      seoSettings = newSettings[0];
    }

    // 3. Run structural SEO audit
    const analysis = runSeoAnalysis({
      title: seoSettings.metaTitle || post.title || "",
      description: seoSettings.metaDescription || post.excerpt || "",
      content: post.content || "",
      slug: post.slug || "",
      focusKeyword: seoSettings.focusKeyword || ""
    });

    // 4. Update the computed score in db
    await db.update(seoSettingsTable)
      .set({ seoScore: analysis.score })
      .where(eq(seoSettingsTable.pageId, pageId));

    return NextResponse.json({
      pageId,
      focusKeyword: seoSettings.focusKeyword,
      seoScore: analysis.score,
      wordCount: analysis.wordCount,
      readingTimeMin: analysis.readingTimeMin,
      checks: analysis.checks
    });
  } catch (error: any) {
    console.error("[SEO Score API] Scoring run failed:", error);
    return NextResponse.json(
      { error: "Internal server error occurred while retrieving SEO score." },
      { status: 500 }
    );
  }
}
