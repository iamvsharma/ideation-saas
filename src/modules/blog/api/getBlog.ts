import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function getBlogHandler(blog: BlogModule) {

  return async (req: Request, { params }: { params: Promise<{ slug: string }> }) => {
    try {
      const { slug } = await params;
      if (!slug) return Response.json({ success: false, error: "Slug or ID is required" }, { status: 400 });

      // First try by slug, then by ID if it looks like a UUID
      let data = await blog.posts.getBlogBySlug(slug);
      
      if (!data && /^[0-9a-fA-F-]{36}$/.test(slug)) {
        data = await blog.posts.getBlogById(slug);
      }

      if (!data) {
        return Response.json({ success: false, error: "Blog not found" }, { status: 404 });
      }

      return Response.json({ success: true, data });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 500 });
    }
  };
}
