import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Dynamic Redirects Engine (Runs on all paths except internal/static resources)
  if (
    !pathname.startsWith("/_next") &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/favicon.ico")
  ) {
    try {
      // Fetch dynamic redirects from the database via an internal cache endpoint
      // to keep the Edge Middleware lightweight and fast.
      const appUrl = request.nextUrl.origin;
      const redirectCheckUrl = `${appUrl}/api/seo/redirects?path=${encodeURIComponent(pathname)}`;
      
      const res = await fetch(redirectCheckUrl, {
        next: { revalidate: 60 }, // Cache lookup for 60 seconds
      });

      if (res.ok) {
        const data = await res.json();
        if (data.redirect) {
          const status = data.redirect.redirectType === "PERMANENT" ? 301 : 302;
          return NextResponse.redirect(new URL(data.redirect.targetPath, request.url), status);
        }
      }
    } catch (err) {
      // Non-blocking fallback if redirect check fails
      console.error("[SEO Middleware] Redirect rule check failed:", err);
    }
  }

  // 2. SEO A/B Testing Splitter
  // Intercept blog page rendering to split traffic between metadata variations
  if (pathname.startsWith("/blog/") && !pathname.includes(".")) {
    const slug = pathname.replace("/blog/", "");

    if (slug && slug !== "feed") {
      let variant = request.cookies.get("seo-experiment-variant")?.value;

      // If no variant is assigned, perform a 50/50 randomized split
      if (!variant) {
        variant = Math.random() < 0.5 ? "A" : "B";
      }

      // Append variant search parameter to route page generation
      const url = request.nextUrl.clone();
      url.searchParams.set("seo_variant", variant);
      
      const response = NextResponse.rewrite(url);

      // Set cookie to pin the user to this variant for consistency
      response.cookies.set("seo-experiment-variant", variant, {
        path: `/blog/${slug}`,
        maxAge: 60 * 60 * 24 * 30, // 30 days persistence
        httpOnly: true,
      });

      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
