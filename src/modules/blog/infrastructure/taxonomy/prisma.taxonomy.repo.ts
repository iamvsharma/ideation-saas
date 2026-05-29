import { 
  TagRepository, 
  CategoryRepository, 
  MetadataRepository 
} from '@taxonomy/index';
import { Tag } from '@taxonomy/domain/tag.model';
import { Category } from '@taxonomy/domain/category.model';
import { TaxonomyMetadata } from '@taxonomy/domain/metadata.model';

/**
 * Prisma Adapter for Tag Data Access (Reference Implementation).
 * Implements the isolated TagRepository contract.
 */
export class PrismaTagRepository implements TagRepository {
  // Mocking prisma for architectural demonstration
  private prisma: any = {
    blogPost: {
      findMany: async () => [],
      findUnique: async () => null,
      update: async () => null,
    }
  };

  async create(tag: Tag): Promise<Tag> {
    return tag;
  }

  async findAll(): Promise<Tag[]> {
    const posts = await this.prisma.blogPost.findMany({
      select: { tags: true, createdAt: true, updatedAt: true }
    });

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
  }
}

/**
 * Prisma Adapter for Category Data Access (Reference Implementation).
 * Implements the isolated CategoryRepository contract.
 */
export class PrismaCategoryRepository implements CategoryRepository {
  private prisma: any = {
    blogCategory: {
      create: async (args: any) => ({ ...args.data, id: "cat-1", createdAt: new Date() }),
      findMany: async () => [],
      findUnique: async () => null,
      update: async () => null,
    }
  };

  async create(category: Category): Promise<Category> {
    const newCat = await this.prisma.blogCategory.create({
      data: {
        name: category.name,
        slug: category.slug,
        description: category.description,
      }
    });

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
    const categories = await this.prisma.blogCategory.findMany();
    return categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: cat.createdAt || new Date(),
      updatedAt: cat.createdAt || new Date()
    }));
  }

  async findById(id: string): Promise<Category | null> {
    const cat = await this.prisma.blogCategory.findUnique({ where: { id } });
    if (!cat) return null;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: cat.createdAt || new Date(),
      updatedAt: cat.createdAt || new Date()
    };
  }

  async findBySlug(slug: string): Promise<Category | null> {
    const cat = await this.prisma.blogCategory.findFirst({ where: { slug } });
    if (!cat) return null;

    return {
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description || undefined,
      level: 0,
      status: 'active',
      tenantId: '1',
      createdAt: cat.createdAt || new Date(),
      updatedAt: cat.createdAt || new Date()
    };
  }
}

/**
 * Prisma Adapter for Metadata Data Access (Reference Implementation).
 * Implements the isolated MetadataRepository contract.
 */
export class PrismaMetadataRepository implements MetadataRepository {
  private prisma: any = {
    blogPost: {
      findUnique: async () => null,
      update: async () => null,
    }
  };

  async save(postId: string, metadata: TaxonomyMetadata): Promise<void> {
    const current = await this.findByPostId(postId) || {};
    await this.prisma.blogPost.update({
      where: { id: postId },
      data: {
        coverImage: metadata.featuredImage || null,
        seoTitle: metadata.seoTitle || null,
        seoDescription: metadata.seoDescription || null,
        metadata: {
          ...current,
          thumbnail: metadata.thumbnail || null,
          canonicalUrl: metadata.canonicalUrl || null
        }
      }
    });
  }

  async findByPostId(postId: string): Promise<TaxonomyMetadata | null> {
    const post = await this.prisma.blogPost.findUnique({
      where: { id: postId },
      select: { coverImage: true, authorId: true, seoTitle: true, seoDescription: true, metadata: true }
    });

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
