import { db } from '@/db/drizzle';
import { eq } from 'drizzle-orm';
import { blogPostsTable, blogCategoriesTable } from '../../db/schema';
import { 
  TagRepository, 
  CategoryRepository, 
  MetadataRepository 
} from '@taxonomy/index';
import { Tag } from '@taxonomy/domain/tag.model';
import { Category } from '@taxonomy/domain/category.model';
import { TaxonomyMetadata } from '@taxonomy/domain/metadata.model';

/**
 * Drizzle Adapter for Tag Data Access.
 * Implements the isolated TagRepository contract.
 */
export class DrizzleTagRepository implements TagRepository {
  async create(tag: Tag): Promise<Tag> {
    // Tags are stored inline in blogPostsTable.tags array.
    // Creating a tag is a virtual operation, returned immediately.
    return tag;
  }

  async findAll(): Promise<Tag[]> {
    const posts = await db.select({
      tags: blogPostsTable.tags,
      createdAt: blogPostsTable.createdAt,
      updatedAt: blogPostsTable.updatedAt
    }).from(blogPostsTable);

    const tagMap = new Map<string, Tag>();
    for (const post of posts) {
      if (post.tags) {
        for (const t of post.tags) {
          if (!tagMap.has(t)) {
            tagMap.set(t, {
              id: t,
              name: t,
              slug: t.toLowerCase().replace(/\s+/g, '-'),
              usageCount: 1,
              createdAt: post.createdAt,
              updatedAt: post.updatedAt
            });
          } else {
            const existing = tagMap.get(t)!;
            existing.usageCount++;
          }
        }
      }
    }
    return Array.from(tagMap.values());
  }

  async findById(id: string): Promise<Tag | null> {
    const tags = await this.findAll();
    return tags.find(t => t.id === id) || null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    const tags = await this.findAll();
    return tags.find(t => t.slug === slug) || null;
  }

  async search(query: string): Promise<Tag[]> {
    const tags = await this.findAll();
    const q = query.toLowerCase();
    return tags.filter(t => t.name.toLowerCase().includes(q) || t.slug.toLowerCase().includes(q));
  }

  async updateUsage(tagId: string): Promise<void> {
    // Usage count is dynamically calculated by findAll() from actual database assignments.
    // Therefore updateUsage is a virtual no-op.
  }
}

/**
 * Drizzle Adapter for Category Data Access.
 * Implements the isolated CategoryRepository contract.
 */
export class DrizzleCategoryRepository implements CategoryRepository {
  async create(category: Category): Promise<Category> {
    const [newCat] = await db.insert(blogCategoriesTable).values({
      name: category.name,
      slug: category.slug,
      description: category.description || null,
    }).returning();

    return {
      id: newCat.id,
      name: newCat.name,
      slug: newCat.slug,
      description: newCat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: newCat.createdAt,
      updatedAt: newCat.createdAt
    };
  }

  async findAll(): Promise<Category[]> {
    const categories = await db.select().from(blogCategoriesTable);

    return categories.map(cat => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: cat.createdAt,
      updatedAt: cat.createdAt
    }));
  }

  async findById(id: string): Promise<Category | null> {
    const [cat] = await db.select().from(blogCategoriesTable).where(eq(blogCategoriesTable.id, id)).limit(1);
    if (!cat) return null;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: cat.createdAt,
      updatedAt: cat.createdAt
    };
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const [cat] = await db.select().from(blogCategoriesTable).where(eq(blogCategoriesTable.slug, slug)).limit(1);
    if (!cat) return null;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: cat.createdAt,
      updatedAt: cat.createdAt
    };
  }
}

/**
 * Drizzle Adapter for Metadata Data Access.
 * Implements the isolated MetadataRepository contract.
 */
export class DrizzleMetadataRepository implements MetadataRepository {
  async save(postId: string, metadata: TaxonomyMetadata): Promise<void> {
    const currentPost = await db.select({
      metadata: blogPostsTable.metadata
    })
    .from(blogPostsTable)
    .where(eq(blogPostsTable.id, postId))
    .limit(1);

    const currentJson = (currentPost[0]?.metadata || {}) as Record<string, any>;

    await db.update(blogPostsTable)
      .set({
        coverImage: metadata.featuredImage || null,
        seoTitle: metadata.seoTitle || null,
        seoDescription: metadata.seoDescription || null,
        authorId: metadata.authorId,
        metadata: {
          ...currentJson,
          thumbnail: metadata.thumbnail || null,
          canonicalUrl: metadata.canonicalUrl || null
        },
        updatedAt: new Date()
      })
      .where(eq(blogPostsTable.id, postId));
  }

  async findByPostId(postId: string): Promise<TaxonomyMetadata | null> {
    const [post] = await db.select({
      coverImage: blogPostsTable.coverImage,
      authorId: blogPostsTable.authorId,
      seoTitle: blogPostsTable.seoTitle,
      seoDescription: blogPostsTable.seoDescription,
      metadata: blogPostsTable.metadata
    })
    .from(blogPostsTable)
    .where(eq(blogPostsTable.id, postId))
    .limit(1);

    if (!post) return null;

    const parsedJson = (post.metadata || {}) as Record<string, any>;

    return {
      featuredImage: post.coverImage || undefined,
      thumbnail: parsedJson.thumbnail || undefined,
      authorId: post.authorId,
      seoTitle: post.seoTitle || undefined,
      seoDescription: post.seoDescription || undefined,
      canonicalUrl: parsedJson.canonicalUrl || undefined
    };
  }
}
