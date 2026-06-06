import { 
  IBlogService, 
  BlogPost, 
  BlogFilters, 
  CreateBlogInput, 
  UpdateBlogInput, 
  PaginatedBlogResponse,
  PublishResult,
  ID
} from '../types';
import { BlogConfig, PartialBlogConfig } from '../config/config.types';
import { mergeBlogConfig } from '../config/merge-config';
import { slugify } from '../utils/blog-utils';
import { BlogEventsService } from './events.service';
import { SEOService } from './seo.service';

export interface IBlogStorageAdapter {
  getById(id: ID): Promise<BlogPost | null>;
  getBySlug(slug: ID): Promise<BlogPost | null>;
  list(filters: BlogFilters, offset: number, limit: number): Promise<{ posts: BlogPost[]; total: number }>;
  create(data: any): Promise<BlogPost>;
  update(id: ID, data: any): Promise<BlogPost>;
  delete(id: ID): Promise<void>;
}

export class BlogService implements IBlogService {
  public events: BlogEventsService;
  public seo: SEOService;
  private config: BlogConfig;

  constructor(
    private adapter: IBlogStorageAdapter,
    userConfig: PartialBlogConfig = {},
    events?: BlogEventsService
  ) {
    this.config = mergeBlogConfig(userConfig);
    this.events = events || new BlogEventsService();
    this.seo = new SEOService();
  }

  async getById(id: ID): Promise<BlogPost | null> {
    return this.adapter.getById(id);
  }

  async getBySlug(slug: string): Promise<BlogPost | null> {
    return this.adapter.getBySlug(slug);
  }

  async list(filters: BlogFilters, page: number = 1, limit: number = 10): Promise<PaginatedBlogResponse> {
    const offset = (page - 1) * limit;
    const { posts, total } = await this.adapter.list(filters, offset, limit);
    
    return {
      data: posts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  async getPublishedBlogs(page: number = 1, limit: number = 10): Promise<{ posts: BlogPost[]; total: number }> {
    const offset = (page - 1) * limit;
    const { posts, total } = await this.adapter.list({ status: 'published' }, offset, limit);
    return { posts, total };
  }

  async getBlogBySlug(slug: string): Promise<BlogPost | null> {
    return this.adapter.getBySlug(slug);
  }

  async getBlogById(id: ID): Promise<BlogPost | null> {
    return this.adapter.getById(id);
  }

  // ALIASES for backward/forward compatibility
  async getPost(slugOrId: string): Promise<BlogPost | null> {
    const post = await this.adapter.getBySlug(slugOrId);
    if (post) return post;
    return this.adapter.getById(slugOrId);
  }

  async listPosts(filters: BlogFilters, page?: number, limit?: number): Promise<PaginatedBlogResponse> {
    return this.list(filters, page, limit);
  }

  async create(input: CreateBlogInput): Promise<BlogPost> {
    // 1. Lifecycle Hook: beforeCreate
    let data = { ...input };
    if (this.config.hooks.beforeCreate) {
      data = await this.config.hooks.beforeCreate(data);
    }

    const slug = data.slug || slugify(data.title);
    const existing = await this.adapter.getBySlug(slug);
    const finalSlug = existing ? `${slug}-${Date.now().toString().slice(-4)}` : slug;

    const post = await this.adapter.create({
      ...data,
      slug: finalSlug,
      status: data.status || this.config.defaultStatus,
      seo: {
        title: data.seo?.title || data.title,
        description: data.seo?.description || this.config.seo.defaultMetaDescription,
        ...data.seo
      },
      tags: data.tags || [],
      categories: [],
      metadata: {}
    });

    // 2. Lifecycle Hook: afterCreate
    if (this.config.hooks.afterCreate) {
      await this.config.hooks.afterCreate(post);
    }

    // @ts-ignore
    await this.events.emit({ type: 'blog.created', payload: { post } });
    return post;
  }

  async update(input: UpdateBlogInput): Promise<BlogPost> {
    const { id, ...data } = input;
    const post = await this.adapter.update(id, data);
    // @ts-ignore
    await this.events.emit({ type: 'blog.updated', payload: { post } });
    return post;
  }

  async updateBlog(id: ID, data: Partial<BlogPost>): Promise<BlogPost> {
    return this.update({ id, ...data } as any);
  }

  async publish(id: ID): Promise<PublishResult> {
    const postBefore = await this.adapter.getById(id);
    if (!postBefore) throw new Error('Post not found');

    // 3. Lifecycle Hook: beforePublish
    if (this.config.hooks.beforePublish) {
      await this.config.hooks.beforePublish(postBefore);
    }

    try {
      const post = await this.adapter.update(id, { 
        status: 'published',
        publishedAt: new Date()
      });

      // 4. Lifecycle Hook: afterPublish
      if (this.config.hooks.afterPublish) {
        await this.config.hooks.afterPublish(post);
      }

      // @ts-ignore
      await this.events.emit({ type: 'blog.published', payload: { post } });

      return {
        success: true,
        postId: post.id,
        url: `${this.config.basePath}/${post.slug}`
      };
    } catch (error: any) {
      return {
        success: false,
        postId: id,
        errors: [error.message]
      };
    }
  }

  async delete(id: ID): Promise<void> {
    await this.adapter.delete(id);
    // @ts-ignore
    await this.events.emit({ type: 'blog.deleted', payload: { id } });
  }

  async deleteBlog(id: ID): Promise<void> {
    return this.delete(id);
  }

  async publishBlog(id: ID): Promise<any> {
    return this.publish(id);
  }

  async unpublishBlog(id: ID): Promise<any> {
    return this.updateBlog(id, { status: 'draft' } as any);
  }

  async scheduleBlog(id: ID, date: Date): Promise<any> {
    return this.updateBlog(id, { status: 'scheduled', publishedAt: date } as any);
  }

  /**
   * Helper to get current config (useful for UI components)
   */
  getConfig(): BlogConfig {
    return this.config;
  }
}
