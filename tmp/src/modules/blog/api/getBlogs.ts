import { BlogModule } from '../blog-module';
import { IBlogStorageAdapter } from '../services/blog.service';
import { PartialBlogConfig } from '../config/config.types';

export function getBlogsHandler(blog: BlogModule) {
  return async (req: Request) => {
    try {
      const { searchParams } = new URL(req.url);
      const status = searchParams.get('status') as any;
      const authorId = searchParams.get('authorId') || undefined;
      const page = parseInt(searchParams.get('page') || '1');
      const limit = parseInt(searchParams.get('limit') || '10');

      const data = await blog.posts.listPosts({ status, authorId }, page, limit);
      return Response.json({ success: true, data });
    } catch (error: any) {
      return Response.json({ success: false, error: error.message }, { status: 500 });
    }
  };
}
