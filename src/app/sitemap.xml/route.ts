import { NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { blogPostsTable } from "@/modules/blog/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

    // 1. Fetch all published blog posts
    const posts = await db.query.blogPostsTable.findMany({
      where: eq(blogPostsTable.status, "published"),
      columns: {
        slug: true,
        updatedAt: true
      }
    });

    // 2. Generate XML content
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Static pages
    const staticPages = ["", "/blog", "/workspace", "/privacy", "/terms"];
    staticPages.forEach((page) => {
      xml += `  <url>\n`;
      xml += `    <loc>${siteUrl}${page}</loc>\n`;
      xml += `    <changefreq>daily</changefreq>\n`;
      xml += `    <priority>${page === "" ? "1.0" : "0.8"}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Dynamic blog posts
    posts.forEach((post) => {
      const lastMod = post.updatedAt ? new Date(post.updatedAt).toISOString() : new Date().toISOString();
      xml += `  <url>\n`;
      xml += `    <loc>${siteUrl}/blog/${post.slug}</loc>\n`;
      xml += `    <lastmod>${lastMod}</lastmod>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.6</priority>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>\n`;

    // 3. Return XML response with correct headers
    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
      }
    });
  } catch (error) {
    console.error("[SEO Sitemap API] Failed to stream sitemap XML:", error);
    return new Response("<error>Internal Server Error</error>", {
      status: 500,
      headers: { "Content-Type": "application/xml" }
    });
  }
}
export const dynamic = "force-dynamic";
