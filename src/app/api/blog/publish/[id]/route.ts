import { blog } from "@/lib/blog";
import { withAdmin } from "@/modules/blog/api/middleware";
import { publishBlogHandler } from "@/modules/blog/api";

export const POST = withAdmin(publishBlogHandler(blog));
