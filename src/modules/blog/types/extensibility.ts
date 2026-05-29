import { BlogPost } from './domain';
import { ID } from './shared';

/**
 * SaaS Conversion Config: Inject sign-up blocks or offers inside blogs.
 */
export interface CTAConfig {
  id: ID;
  type: 'newsletter' | 'product_launch' | 'discount';
  title: string;
  buttonText: string;
  link: string;
  position: 'top' | 'middle' | 'bottom' | 'sticky';
}

/**
 * Lifecycle Event Types
 */
export enum BlogEventType {
  CREATED = 'blog.created',
  UPDATED = 'blog.updated',
  PUBLISHED = 'blog.published',
  DELETED = 'blog.deleted'
}

export interface BlogEvent {
  type: BlogEventType;
  payload: {
    post: BlogPost;
    timestamp: Date;
    actorId?: ID; // Who performed the action
  };
}

/**
 * Hook System: For AI generation, Analytics, or external Slack notifications.
 */
export interface BlogHooks {
  beforeCreate?: (input: any) => Promise<any>;
  afterPublish?: (post: BlogPost) => Promise<void>;
  onAIAnalyze?: (content: string) => Promise<Partial<BlogPost['seo']>>;
}
