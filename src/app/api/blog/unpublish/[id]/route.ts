import { blog } from "@/lib/blog";
import { withAdmin } from "@/modules/blog/api/middleware";
import { unpublishBlogHandler } from "@/modules/blog/api";

export const POST = withAdmin(unpublishBlogHandler(blog));
