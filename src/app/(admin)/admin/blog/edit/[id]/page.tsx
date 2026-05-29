import { blog } from "@/lib/blog";
import { EditorWrapper } from "@/modules/blog/components/admin/EditorWrapper";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { redirect, notFound } from "next/navigation";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Protection (Disabled for development)
  /*
  const session = await auth.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    const { id } = await params;
    redirect(`/login?callbackUrl=/admin/blog/edit/${id}`);
  }
  */

  // 2. Fetch the post to edit
  const { id } = await params;
  const post = await blog.posts.getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <main className="h-screen bg-zinc-950 overflow-hidden">
      <EditorWrapper initialPost={post} />
    </main>
  );
}
