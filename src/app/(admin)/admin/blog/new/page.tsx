import { EditorWrapper } from "@/modules/blog/components/admin/EditorWrapper";
import { auth } from "@/lib/auth/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function NewPostPage() {
  // 1. Protection (Disabled for development)
  /*
  const session = await auth.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/admin/blog/new");
  }
  */

  return (
    <main className="h-screen bg-zinc-950 overflow-hidden">
      <EditorWrapper />
    </main>
  );
}
