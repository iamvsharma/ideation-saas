import { blog } from "@/lib/blog";
import { withAdmin } from "@/modules/blog/api/middleware";
import { scheduleBlogHandler } from "@/modules/blog/api";

export const POST = withAdmin(scheduleBlogHandler(blog));
