import { revalidatePath } from 'next/cache';
import { IBlogStorageAdapter } from './blog.service';
import { BlogConfig } from '../config/config.types';
import { BlogEventsService } from './events.service';
import { BlogEventType } from '../types/extensibility';
import { ID, BlogPost } from '../types';

/**
 * PublishService: Manages the lifecycle and visibility transitions of blog posts.
 * Decoupled from specific ORMs and focused on strict business rules.
 */
export class PublishService {
  constructor(
    private adapter: IBlogStorageAdapter,
    private config: BlogConfig,
    private events: BlogEventsService
  ) {}

  /**
   * Transitions a blog post from Draft/Scheduled to Live.
   * Performs validation, triggers hooks, and invalidates caches.
   */
  async publishBlog(id: ID): Promise<BlogPost> {
    const post = await this.adapter.getById(id);

    // --- 1. Validation Logic ---
    if (!post) throw new Error(`Publish Error: Blog with ID ${id} not found.`);
    if (post.status === 'published') throw new Error('Publish Error: Blog is already published.');
    
    if (!post.title || !post.content) {
      throw new Error('Publish Error: Cannot publish a blog without a title and content.');
    }
    if (!post.slug) throw new Error('Publish Error: Blog must have a valid slug before publishing.');

    // --- 2. Pre-Publish Lifecycle Hook ---
    if (this.config.hooks.beforePublish) {
      await this.config.hooks.beforePublish(post);
    }

    // --- 3. Database Persistence ---
    const updatedPost = await this.adapter.update(id, {
      status: 'published',
      publishedAt: new Date(),
      updatedAt: new Date(),
    });

    // --- 4. SEO & Analytics Orchestration ---
    // Note: In a production app, these would be handled via the event bus or specialized services.
    console.log(`[SEO] Generating sitemap entry for: ${updatedPost.slug}`);
    console.log(`[Analytics] Instrumentation triggered for: ${id}`);

    // --- 5. Cache Invalidation (Next.js Revalidation) ---
    this.triggerRevalidation(updatedPost);

    // --- 6. Post-Publish Lifecycle Hook & Event Emission ---
    if (this.config.hooks.afterPublish) {
      await this.config.hooks.afterPublish(updatedPost);
    }

    this.events.emit({
      type: BlogEventType.PUBLISHED,
      payload: { post: updatedPost, timestamp: new Date() }
    });

    return updatedPost;
  }

  /**
   * Reverts a published post back to a draft state.
   */
  async unpublishBlog(id: ID): Promise<BlogPost> {
    const post = await this.adapter.getById(id);
    if (!post) throw new Error('Blog not found.');

    const updatedPost = await this.adapter.update(id, {
      status: 'draft',
      publishedAt: undefined, // Clear the published date
      updatedAt: new Date(),
    });

    this.triggerRevalidation(updatedPost);
    
    this.events.emit({
      type: BlogEventType.UPDATED,
      payload: { post: updatedPost, timestamp: new Date() }
    });

    return updatedPost;
  }

  /**
   * Prepares a post for future publication.
   */
  async scheduleBlog(id: ID, publishDate: Date): Promise<BlogPost> {
    if (publishDate <= new Date()) {
      throw new Error('Schedule Error: Publish date must be in the future.');
    }

    const updatedPost = await this.adapter.update(id, {
      status: 'scheduled',
      publishedAt: publishDate,
      updatedAt: new Date(),
    });

    this.events.emit({
      type: BlogEventType.UPDATED,
      payload: { post: updatedPost, timestamp: new Date() }
    });

    return updatedPost;
  }

  /**
   * Background Worker Logic: Processes all posts that are due for publication.
   * Typically triggered by a cron job or a scheduled task.
   */
  async processScheduledPosts(): Promise<{ publishedCount: number; errors: any[] }> {
    console.log('[Worker] Checking for scheduled posts due for publication...');
    
    const now = new Date();
    const { posts } = await this.adapter.list({ 
      status: 'scheduled',
      // The adapter implementation should ideally handle filtering by date
      // but we will filter here for safety if the adapter is limited.
    }, 0, 100);

    const duePosts = posts.filter(p => p.publishedAt && p.publishedAt <= now);
    const results = { publishedCount: 0, errors: [] as any[] };

    for (const post of duePosts) {
      try {
        await this.publishBlog(post.id);
        results.publishedCount++;
        console.log(`[Worker] Successfully published scheduled post: ${post.title}`);
      } catch (error: any) {
        results.errors.push({ id: post.id, error: error.message });
        console.error(`[Worker] Failed to publish post ${post.id}:`, error);
      }
    }

    return results;
  }

  /**
   * Internal Helper: Triggers framework-level cache revalidation.
   * Abstracted to prevent tight coupling with Next.js internals.
   */
  private triggerRevalidation(post: BlogPost): void {
    if (!this.config.revalidation.enableRevalidation) return;

    try {
      const paths = typeof this.config.revalidation.paths === 'function'
        ? this.config.revalidation.paths(post)
        : this.config.revalidation.paths;

      paths.forEach((path) => {
        console.log(`[Revalidation] Invalidating path: ${path}`);
        revalidatePath(path);
      });
    } catch (error) {
      console.warn('[Revalidation] Failed to revalidate paths. This is expected in non-Next.js environments.');
    }
  }
}
