import { NextResponse } from "next/server";
import { db } from "@/db/drizzle";
import { redirectsTable } from "@/modules/blog/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path");

    if (!path) {
      return NextResponse.json({ redirect: null });
    }

    // Query active redirects for matching source path
    const redirectRule = await db.query.redirectsTable.findFirst({
      where: and(
        eq(redirectsTable.sourcePath, path),
        eq(redirectsTable.isActive, true)
      ),
    });

    return NextResponse.json({ redirect: redirectRule || null });
  } catch (error: any) {
    console.error("[SEO Redirects API] Failed to fetch redirect rule:", error);
    return NextResponse.json({ redirect: null }, { status: 500 });
  }
}
