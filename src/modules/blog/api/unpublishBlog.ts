import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function unpublishBlogHandler(blog: BlogModule) {
  return async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
    try {
      const { id } = await params;
      if (!id) return Response.json({ success: false, error: "ID is required" }, { status: 400 });

      const data = await blog.posts.unpublishBlog(id);
      return Response.json({ success: true, data });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 400 });
    }
  };
}
