import { blog } from "@/lib/blog";
import { PostCard } from "@/modules/blog";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights & Strategy | Ideation SaaS",
  description: "Explore the latest thinking on SaaS development, founding ventures, and zero-touch engineering.",
};

export default async function BlogListingPage() {
  // Use the centralized service layer directly
  const { posts } = await blog.posts.getPublishedBlogs();

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Insights <span className="text-zinc-500">&</span> Ideas
          </h1>
          <p className="max-w-2xl text-lg text-zinc-400 leading-relaxed">
            Expert strategies for building, validating, and scaling the next generation of SaaS companies.
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-40 border border-dashed border-zinc-900 rounded-[2.5rem]">
            <h2 className="text-2xl font-semibold text-zinc-500">No stories yet.</h2>
            <p className="text-zinc-600 mt-2">Check back soon for founding insights.</p>
          </div>
        )}
      </div>
    </main>
  );
}
