import { BlogPost } from '../../types';
import { AIService } from '../ai.service';
import { BlogConfig } from '../../config/config.types';

/**
 * An AI-powered SEO Optimizer extension.
 * Automatically generates optimized meta titles and descriptions
 * if they are missing before a post is published.
 */
export class AISEOOptimizer {
  private ai: AIService;

  constructor(config: BlogConfig) {
    this.ai = new AIService(config as any);
  }

  /**
   * Analyzes the post and populates missing SEO fields.
   * Designed to be plugged into BlogConfig.hooks.beforePublish
   */
  async optimize(post: BlogPost): Promise<void> {
    // Only optimize if SEO fields are missing
    const needsTitle = !post.seo?.title || post.seo.title === post.title;
    const needsDescription = !post.seo?.description || post.seo.description === post.excerpt;

    if (!needsTitle && !needsDescription) {
      console.log(`✨ Post "${post.title}" already has custom SEO. Skipping AI optimization.`);
      return;
    }

    console.log(`🤖 AI is optimizing SEO for: ${post.title}...`);

    try {
      const suggestions = await this.ai.generatePostMetadata(post.title, post.content);

      if (needsTitle) {
        post.seo.title = suggestions.seoTitle;
      }
      if (needsDescription) {
        post.seo.description = suggestions.seoDescription;
      }

      console.log(`✅ SEO optimized for: ${post.title}`);
    } catch (error) {
      console.error('❌ AI SEO Optimization failed:', error);
    }
  }
}
