import { blog } from "@/lib/blog";
import { withAdmin } from "@/modules/blog/api/middleware";
import { getBlogsHandler, createBlogHandler } from "@/modules/blog/api";

export const GET = getBlogsHandler(blog);
export const POST = withAdmin(createBlogHandler(blog));
