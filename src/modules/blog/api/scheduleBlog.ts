import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function scheduleBlogHandler(blog: BlogModule) {
  return async (req: Request, { params }: { params: Promise<{ id: string }> }) => {
    try {
      const { id } = await params;
      if (!id) return Response.json({ success: false, error: "ID is required" }, { status: 400 });

      const { publishAt } = await req.json();
      if (!publishAt) {
        return Response.json({ success: false, error: "publishAt date is required" }, { status: 400 });
      }

      const data = await blog.posts.scheduleBlog(id, new Date(publishAt));
      return Response.json({ success: true, data });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 400 });
    }
  };
}
