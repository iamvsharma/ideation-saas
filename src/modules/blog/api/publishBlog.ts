import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function publishBlogHandler(blog: BlogModule) {
  return async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
    try {
      const { id } = await params;
      if (!id) return Response.json({ success: false, error: "ID is required" }, { status: 400 });

      const data = await blog.posts.publishBlog(id);
      return Response.json({ success: true, data });
    } catch (error: any) {
      const status = error.message.includes('not found') ? 404 : 400;
      return Response.json({ success: false, error: error.message }, { status });
    }
  };
}
