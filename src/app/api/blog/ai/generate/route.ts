import { blog } from "@/lib/blog";
import { withAdmin } from "@/modules/blog/api/middleware";
import { aiGenerateHandler } from "@/modules/blog/api";

export const POST = withAdmin(aiGenerateHandler(blog));
