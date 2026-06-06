import { blog } from "@/lib/blog";
import { withAdmin } from "@/modules/blog/api/middleware";
import { getBlogHandler, updateBlogHandler, deleteBlogHandler } from "@/modules/blog/api";

export const GET = (req: Request, { params }: { params: Promise<{ id: string }> }) => {
  return getBlogHandler(blog)(req, { params: params as any });
};

export const PUT = withAdmin(updateBlogHandler(blog));
export const DELETE = withAdmin(deleteBlogHandler(blog));
