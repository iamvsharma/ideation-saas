import { TagRepository } from "./tag.repository";
import { CategoryRepository } from "./category.repository";
import { MetadataRepository } from "./metadata.repository";
import { Tag } from "../domain/tag.model";
import { Category } from "../domain/category.model";
import { TaxonomyMetadata } from "../domain/metadata.model";

/**
 * In-Memory Adapter for Tag Data Access
 * Ideal for testing, rapid prototyping, and zero-config module initialization.
 */
export class InMemoryTagRepository implements TagRepository {
  private tags = new Map<string, Tag>();

  async create(tag: Tag): Promise<Tag> {
    this.tags.set(tag.id, tag);
    return tag;
  }

  async findAll(): Promise<Tag[]> {
    return Array.from(this.tags.values());
  }

  async findById(id: string): Promise<Tag | null> {
    return this.tags.get(id) || null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    for (const tag of this.tags.values()) {
      if (tag.slug === slug) return tag;
    }
    return null;
  }

  async search(query: string): Promise<Tag[]> {
    const q = query.toLowerCase();
    return Array.from(this.tags.values()).filter(tag => 
      tag.name.toLowerCase().includes(q) || tag.slug.toLowerCase().includes(q)
    );
  }

  async updateUsage(tagId: string): Promise<void> {
    const tag = this.tags.get(tagId);
    if (tag) {
      this.tags.set(tagId, { ...tag, usageCount: tag.usageCount + 1 });
    }
  }
}

/**
 * In-Memory Adapter for Category Data Access
 */
export class InMemoryCategoryRepository implements CategoryRepository {
  private categories = new Map<string, Category>();

  async create(category: Category): Promise<Category> {
    this.categories.set(category.id, category);
    return category;
  }

  async findAll(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async findById(id: string): Promise<Category | null> {
    return this.categories.get(id) || null;
  }

  async findBySlug(slug: string): Promise<Category | null> {
    for (const category of this.categories.values()) {
      if (category.slug === slug) return category;
    }
    return null;
  }
}

/**
 * In-Memory Adapter for Metadata Data Access
 */
export class InMemoryMetadataRepository implements MetadataRepository {
  private metadata = new Map<string, TaxonomyMetadata>();

  async save(postId: string, metadata: TaxonomyMetadata): Promise<void> {
    // Upsert logic: merge with existing if present
    const existing = this.metadata.get(postId) || {};
    this.metadata.set(postId, { ...existing, ...metadata });
  }

  async findByPostId(postId: string): Promise<TaxonomyMetadata | null> {
    return this.metadata.get(postId) || null;
  }
}
