import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function createBlogHandler(blog: BlogModule) {

  return async (req: Request) => {
    try {
      const body = await req.json();
      
      if (!body.title) {
        return Response.json({ success: false, error: "Title is required" }, { status: 400 });
      }

      const data = await blog.posts.create(body);
      return Response.json({ success: true, data }, { status: 201 });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 500 });
    }
  };
}
