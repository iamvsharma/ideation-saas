import { IBlogStorageAdapter, BlogService } from './services/blog.service';
import { PublishService } from './services/publish.service';
import { SEOService } from './services/seo.service';
import { AnalyticsService } from './services/analytics.service';
import { AIService } from './services/ai.service';
import { BlogEventsService } from './services/events.service';
import { BlogConfig, PartialBlogConfig } from './config/config.types';
import { mergeBlogConfig } from './config/merge-config';

/**
 * The BlogModule is the master controller for the blog engine.
 * It initializes and coordinates all services.
 */
export class BlogModule {
  public config: BlogConfig;
  public events: BlogEventsService;
  
  public posts: BlogService;
  public publish: PublishService;
  public seo: SEOService;
  public analytics: AnalyticsService;
  public ai: AIService;

  /**
   * Initializes the Blog Module with a storage adapter and optional config overrides.
   * 
   * @param adapter - The DB-specific adapter (Drizzle, Prisma, etc.)
   * @param userConfig - Partial configuration overrides from the host app
   */
  constructor(
    adapter: IBlogStorageAdapter,
    userConfig: PartialBlogConfig = {}
  ) {
    // 1. Core initialization
    this.config = mergeBlogConfig(userConfig);
    this.events = new BlogEventsService();

    // 2. Service initialization (sharing the same adapter/config/events)
    this.posts = new BlogService(adapter, this.config, this.events);
    this.publish = new PublishService(adapter, this.config, this.events);
    
    // 3. Utility service initialization
    this.seo = new SEOService();
    this.analytics = new AnalyticsService();
    this.ai = new AIService(this.config);

    this.ai = new AIService(this.config);
  }

  /**
   * Static Factory for easy instantiation in Next.js Server Components or API routes.
   */
  static init(adapter: IBlogStorageAdapter, config?: PartialBlogConfig) {
    return new BlogModule(adapter, config);
  }
}
