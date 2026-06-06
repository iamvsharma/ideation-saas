import { NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { blogPostsTable, seoSettingsTable } from "@/modules/blog/db/schema";
import { usersTable } from "@/db/schema";
import { revalidatePath } from "next/cache";

interface ProgrammaticPageRequest {
  templateTitle: string;
  templateContent: string;
  excerptTemplate?: string;
  categoryId?: string;
  authorId?: string;
  pages: Array<{
    slug: string;
    variables: Record<string, string>;
  }>;
}

export async function POST(request: Request) {
  try {
    const body: ProgrammaticPageRequest = await request.json();
    const { templateTitle, templateContent, excerptTemplate = "", categoryId, authorId, pages } = body;

    if (!templateTitle || !templateContent || !pages || pages.length === 0) {
      return NextResponse.json(
        { error: "Required fields: templateTitle, templateContent, and pages list must be provided." },
        { status: 400 }
      );
    }

    // Resolve an author ID (from body, or first database user, or throw)
    let finalAuthorId = authorId;
    if (!finalAuthorId) {
      const firstUser = await db.query.usersTable.findFirst();
      if (!firstUser) {
        return NextResponse.json(
          { error: "No users found in database to assign as author. Provide an authorId." },
          { status: 400 }
        );
      }
      finalAuthorId = firstUser.id;
    }

    const createdPages = [];

    // Process all programmatic page templates
    for (const pageItem of pages) {
      const { slug, variables } = pageItem;

      // Replace template parameters (e.g. {{city}}) with variables mapping
      let title = templateTitle;
      let content = templateContent;
      let excerpt = excerptTemplate;

      Object.entries(variables).forEach(([key, val]) => {
        const placeholder = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "g");
        title = title.replace(placeholder, val);
        content = content.replace(placeholder, val);
        excerpt = excerpt.replace(placeholder, val);
      });

      // Insert post into database
      const [newPost] = await db.insert(blogPostsTable)
        .values({
          slug,
          title,
          content,
          excerpt: excerpt || null,
          authorId: finalAuthorId,
          categoryId: categoryId || null,
          status: "published",
          publishedAt: new Date()
        })
        .returning();

      // Initialize default SEO settings
      await db.insert(seoSettingsTable)
        .values({
          pageId: newPost.id,
          metaTitle: title.substring(0, 60),
          metaDescription: excerpt ? excerpt.substring(0, 160) : title.substring(0, 160),
          robotsMeta: "index, follow",
          seoScore: 70 // default initial score
        });

      // Perform dynamic on-demand ISR cache purge for this route
      try {
        revalidatePath(`/blog/${slug}`);
      } catch (err) {
        console.warn(`[Programmatic SEO] Revalidation call failed for slug ${slug}:`, err);
      }

      createdPages.push({
        id: newPost.id,
        slug: newPost.slug,
        title: newPost.title
      });
    }

    // Revalidate index page to show new blog posts
    try {
      revalidatePath("/blog");
    } catch (err) {}

    return NextResponse.json({
      success: true,
      count: createdPages.length,
      pages: createdPages
    });
  } catch (error: any) {
    console.error("[SEO Programmatic API] Generation batch failed:", error);
    return NextResponse.json(
      { error: "Internal server error occurred during batch page generation." },
      { status: 500 }
    );
  }
}
