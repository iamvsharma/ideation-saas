import { BlogPost, BlogStatus } from './domain';
import { CreateBlogInput, UpdateBlogInput, PaginatedBlogResponse } from './api';
import { ID } from './shared';

export interface BlogFilters {
  status?: BlogStatus;
  authorId?: ID;
  tag?: string;
  search?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface PublishResult {
  success: boolean;
  postId: ID;
  url?: string;
  errors?: string[];
}

/**
 * Interface for the Blog Orchestrator.
 * DB-Agnostic: Implementation handles the actual data fetching.
 */
export interface IBlogService {
  getById(id: ID): Promise<BlogPost | null>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  list(filters: BlogFilters, page: number, limit: number): Promise<PaginatedBlogResponse>;
  create(input: CreateBlogInput): Promise<BlogPost>;
  update(input: UpdateBlogInput): Promise<BlogPost>;
  publish(id: ID): Promise<PublishResult>;
  delete(id: ID): Promise<void>;
}
