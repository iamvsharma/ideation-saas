import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function deleteBlogHandler(blog: BlogModule) {
  return async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
    try {
      const { id } = await params;
      if (!id) return Response.json({ success: false, error: "ID is required" }, { status: 400 });

      await blog.posts.deleteBlog(id);
      return Response.json({ success: true });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 500 });
    }
  };
}
