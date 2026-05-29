import { ID, Slug, Timestamps } from './shared';

export type BlogStatus = 'draft' | 'published' | 'scheduled' | 'archived';

export interface SEOMetadata {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  robotsMeta?: string;
}

export interface BlogAuthor {
  id: ID;
  name: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  socialLinks?: Record<string, string>;
}

/**
 * The primary Blog Post entity.
 * Uses a Generic TMetadata for framework-specific extensibility.
 */
export interface BlogPost<TMetadata = Record<string, unknown>> extends Timestamps {
  id: ID;
  slug: Slug;
  title: string;
  content: string;
  excerpt?: string;
  status: BlogStatus;
  authorId: ID;
  author?: BlogAuthor;
  seo: SEOMetadata;
  tags: string[];
  categories: string[];
  categoryId?: string | null;
  coverImage?: string | null;
  metadata: TMetadata;
}
