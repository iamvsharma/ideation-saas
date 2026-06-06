import { blog } from "@/lib/blog";
import { AdminDashboard } from "@/modules/blog/components/admin/AdminDashboard";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function BlogAdminPage() {
  // 1. Protection (Disabled for development)
  /*
  const session = await auth.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/admin/blog");
  }
  */

  // 2. Fetch all posts (including drafts) for the admin view
  const { data: posts } = await blog.posts.list({}, 1, 100);

  return (
    <main className="min-h-screen bg-zinc-950 pt-24 pb-12">
      <AdminDashboard initialPosts={posts} />
    </main>
  );
}
