import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function updateBlogHandler(blog: BlogModule) {
  return async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
    try {
      const { id } = await params;
      if (!id) return Response.json({ success: false, error: "ID is required" }, { status: 400 });

      const body = await req.json();
      const data = await blog.posts.updateBlog(id, body);
      return Response.json({ success: true, data });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 500 });
    }
  };
}
