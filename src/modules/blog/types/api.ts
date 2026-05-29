import { BlogPost, BlogStatus } from './domain';
import { ID } from './shared';

export interface CreateBlogInput {
  title: string;
  content: string;
  slug?: string;
  authorId: ID;
  status?: BlogStatus;
  tags?: string[];
  seo?: Partial<BlogPost['seo']>;
}

export interface UpdateBlogInput extends Partial<Omit<CreateBlogInput, 'authorId'>> {
  id: ID;
}

export interface PublishBlogInput {
  id: ID;
  publishAt?: Date; // Supports scheduling
}

export interface BlogResponse<T = BlogPost> {
  data: T;
  meta?: Record<string, any>;
}

export interface PaginatedBlogResponse<T = BlogPost> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
