import { blog } from "@/lib/blog";
import { notFound } from "next/navigation";
import { BlogCTA } from "@/modules/blog/components/public/BlogCTA";
import { NewsletterSignup } from "@/modules/blog/components/public/NewsletterSignup";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";

/**
 * Dynamic SEO Metadata
 */
export async function generateMetadata({ 
  params,
  searchParams
}: { 
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ seo_variant?: string }>;
}) {
  const { slug } = await params;
  const { seo_variant } = await searchParams;
  const post = await blog.posts.getBlogBySlug(slug);

  if (!post || post.status !== 'published') return {};

  let title = post.seo?.title || post.title;
  let description = post.seo?.description || post.excerpt || "";

  // Apply SEO A/B testing variation B adjustments
  if (seo_variant === "B") {
    title = `${title} | Ideation Guide`;
    description = `[Optimized Variant B] ${description}`;
  }

  const robotsStr = post.seo?.robotsMeta || 'index, follow';
  const index = !robotsStr.includes('noindex');
  const follow = !robotsStr.includes('nofollow');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: post.publishedAt?.toISOString(),
    },
    alternates: {
      canonical: post.seo?.canonicalUrl || undefined,
    },
    robots: {
      index,
      follow,
    }
  };
}

export default async function BlogPostPage({ 
  params,
  searchParams
}: { 
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ seo_variant?: string }>;
}) {
  const { slug } = await params;
  const { seo_variant } = await searchParams;
  const post = await blog.posts.getBlogBySlug(slug);

  // Security & Visibility check
  if (!post || post.status !== 'published') {
    notFound();
  }

  // Calculate reading time (simple estimation)
  const wordCount = post.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  // Split content for middle CTA insertion (optional advanced logic)
  const contentParts = post.content.split('</h2>');
  const hasMultipleParts = contentParts.length > 1;

  // Retrieve JSON-LD Schema from page metadata for server-side injection
  const schemaGraph = post.metadata?.jsonLdSchema;

  return (
    <article className="min-h-screen bg-zinc-950 text-zinc-100 pt-32 pb-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-500/5 blur-[120px] rounded-full -z-10" />

      <header className="max-w-3xl mx-auto px-6 mb-16">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Blog
        </Link>

        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.categories.map((cat: string) => (
              <span key={cat} className="px-2.5 py-1 bg-purple-500/10 text-purple-400 text-xs font-black uppercase tracking-wider border border-purple-500/20">
                {cat}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-6 text-zinc-500 text-xs font-bold uppercase tracking-widest mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5" />
            {readingTime} min read
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
          {post.title}
        </h1>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden shadow-xl" />
          <div className="text-left">
            <div className="text-sm font-bold text-zinc-200">{post.authorId || "Founding Team"}</div>
            <div className="text-xs text-zinc-500">Expert Insights</div>
          </div>
        </div>
      </header>

      {/* Top CTA */}
      <div className="max-w-3xl mx-auto px-6 mb-12">
        <BlogCTA variant="top" />
      </div>

      {/* Main Content Surface */}
      <div className="max-w-3xl mx-auto px-6">
        {hasMultipleParts ? (
          <>
            <div 
              className="prose prose-invert prose-zinc max-w-none prose-lg
              prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight 
              prose-p:text-zinc-400 prose-p:leading-relaxed 
              prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-zinc-100 prose-code:text-blue-300
              prose-img:rounded-3xl prose-img:border prose-img:border-zinc-800"
              dangerouslySetInnerHTML={{ __html: contentParts[0] + '</h2>' }} 
            />
            <BlogCTA variant="middle" />
            <div 
              className="prose prose-invert prose-zinc max-w-none prose-lg
              prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight 
              prose-p:text-zinc-400 prose-p:leading-relaxed 
              prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
              prose-strong:text-zinc-100 prose-code:text-blue-300
              prose-img:rounded-3xl prose-img:border prose-img:border-zinc-800"
              dangerouslySetInnerHTML={{ __html: contentParts.slice(1).join('</h2>') }} 
            />
          </>
        ) : (
          <div 
            className="prose prose-invert prose-zinc max-w-none prose-lg
            prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight 
            prose-p:text-zinc-400 prose-p:leading-relaxed 
            prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-zinc-100 prose-code:text-blue-300
            prose-img:rounded-3xl prose-img:border prose-img:border-zinc-800"
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        )}

        {/* Tags List */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-16 mb-8">
            {post.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 bg-zinc-900 border border-zinc-800 text-xs font-bold text-zinc-400">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Section */}
      <footer className="max-w-3xl mx-auto px-6 mt-20">
        <BlogCTA variant="bottom" />
        <NewsletterSignup />
        
        <div className="mt-20 pt-12 border-t border-zinc-900 text-center">
           <p className="text-zinc-600 text-sm">
             © {new Date().getFullYear()} Ideation SaaS. Built for founders.
           </p>
        </div>
      </footer>

      {/* JSON-LD Structured Data Injection */}
      {!!schemaGraph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
      )}
    </article>
  );
}
