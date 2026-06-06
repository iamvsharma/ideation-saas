import { eq, desc, and, ilike, sql } from 'drizzle-orm';
import { BlogPost, BlogFilters, ID } from '../types';
import { blogPostsTable, blogCategoriesTable, seoSettingsTable } from '../db/schema';
import { NeonHttpDatabase } from 'drizzle-orm/neon-http';

export class DrizzleStorageAdapter {
  constructor(private db: NeonHttpDatabase<any>) {}

  async getById(id: ID): Promise<BlogPost | null> {
    const [result] = await this.db
      .select({
        post: blogPostsTable,
        seo: seoSettingsTable,
        category: blogCategoriesTable,
      })
      .from(blogPostsTable)
      .leftJoin(seoSettingsTable, eq(blogPostsTable.id, seoSettingsTable.pageId))
      .leftJoin(blogCategoriesTable, eq(blogPostsTable.categoryId, blogCategoriesTable.id))
      .where(eq(blogPostsTable.id, id as any));

    if (!result) return null;

    const postData = result.post as any;
    postData.categories = result.category?.name ? [result.category.name] : [];
    postData.seo = {
      title: result.seo?.metaTitle || '',
      description: result.seo?.metaDescription || '',
      canonicalUrl: result.seo?.canonicalUrl || '',
      robotsMeta: result.seo?.robotsMeta || 'index, follow',
      keywords: result.seo?.focusKeyword ? [result.seo.focusKeyword] : [],
    };
    return postData;
  }

  async getBySlug(slug: string): Promise<BlogPost | null> {
    const [result] = await this.db
      .select({
        post: blogPostsTable,
        seo: seoSettingsTable,
        category: blogCategoriesTable,
      })
      .from(blogPostsTable)
      .leftJoin(seoSettingsTable, eq(blogPostsTable.id, seoSettingsTable.pageId))
      .leftJoin(blogCategoriesTable, eq(blogPostsTable.categoryId, blogCategoriesTable.id))
      .where(eq(blogPostsTable.slug, slug));

    if (!result) return null;

    const postData = result.post as any;
    postData.categories = result.category?.name ? [result.category.name] : [];
    postData.seo = {
      title: result.seo?.metaTitle || '',
      description: result.seo?.metaDescription || '',
      canonicalUrl: result.seo?.canonicalUrl || '',
      robotsMeta: result.seo?.robotsMeta || 'index, follow',
      keywords: result.seo?.focusKeyword ? [result.seo.focusKeyword] : [],
    };
    return postData;
  }

  async list(filters: BlogFilters, offset: number, limit: number): Promise<{ posts: BlogPost[]; total: number }> {
    const where = [];
    if (filters?.status) where.push(eq(blogPostsTable.status, filters.status as any));
    if (filters?.authorId) where.push(eq(blogPostsTable.authorId, filters.authorId as any));
    if (filters?.search) where.push(ilike(blogPostsTable.title, `%${filters.search}%`));

    const postsWithSeoAndCategory = await this.db
      .select({
        post: blogPostsTable,
        seo: seoSettingsTable,
        category: blogCategoriesTable,
      })
      .from(blogPostsTable)
      .leftJoin(seoSettingsTable, eq(blogPostsTable.id, seoSettingsTable.pageId))
      .leftJoin(blogCategoriesTable, eq(blogPostsTable.categoryId, blogCategoriesTable.id))
      .where(and(...where))
      .orderBy(desc(blogPostsTable.publishedAt), desc(blogPostsTable.createdAt))
      .limit(limit)
      .offset(offset);

    const posts = postsWithSeoAndCategory.map(({ post, seo, category }) => {
      const postData = post as any;
      postData.categories = category?.name ? [category.name] : [];
      postData.seo = {
        title: seo?.metaTitle || '',
        description: seo?.metaDescription || '',
        canonicalUrl: seo?.canonicalUrl || '',
        robotsMeta: seo?.robotsMeta || 'index, follow',
        keywords: seo?.focusKeyword ? [seo.focusKeyword] : [],
      };
      return postData;
    });

    const [{ count }] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(blogPostsTable)
      .where(and(...where));

    return { posts: posts as any[], total: Number(count) };
  }

  async create(data: any): Promise<BlogPost> {
    const { seo, categories, ...postFields } = data;
    const [post] = await this.db.insert(blogPostsTable).values(postFields).returning();

    const [seoSettings] = await this.db
      .insert(seoSettingsTable)
      .values({
        pageId: post.id,
        metaTitle: seo?.title || post.title,
        metaDescription: seo?.description || post.excerpt || '',
        canonicalUrl: seo?.canonicalUrl || '',
        robotsMeta: seo?.robotsMeta || 'index, follow',
        focusKeyword: seo?.keywords?.[0] || '',
      })
      .returning();

    let categoryName = '';
    if (post.categoryId) {
      const [cat] = await this.db
        .select({ name: blogCategoriesTable.name })
        .from(blogCategoriesTable)
        .where(eq(blogCategoriesTable.id, post.categoryId));
      if (cat) categoryName = cat.name;
    }

    const postData = post as any;
    postData.categories = categoryName ? [categoryName] : [];
    postData.seo = {
      title: seoSettings?.metaTitle || '',
      description: seoSettings?.metaDescription || '',
      canonicalUrl: seoSettings?.canonicalUrl || '',
      robotsMeta: seoSettings?.robotsMeta || 'index, follow',
      keywords: seoSettings?.focusKeyword ? [seoSettings.focusKeyword] : [],
    };
    return postData;
  }

  async update(id: ID, data: any): Promise<BlogPost> {
    const { seo, categories, ...postFields } = data;
    const [post] = await this.db
      .update(blogPostsTable)
      .set({ ...postFields, updatedAt: new Date() })
      .where(eq(blogPostsTable.id, id as any))
      .returning();

    if (!post) throw new Error('Post not found');

    let seoSettings;
    if (seo) {
      const [upserted] = await this.db
        .insert(seoSettingsTable)
        .values({
          pageId: post.id,
          metaTitle: seo.title || post.title,
          metaDescription: seo.description || post.excerpt || '',
          canonicalUrl: seo.canonicalUrl || '',
          robotsMeta: seo.robotsMeta || 'index, follow',
          focusKeyword: seo.keywords?.[0] || '',
        })
        .onConflictDoUpdate({
          target: seoSettingsTable.pageId,
          set: {
            metaTitle: seo.title || post.title,
            metaDescription: seo.description || post.excerpt || '',
            canonicalUrl: seo.canonicalUrl || '',
            robotsMeta: seo.robotsMeta || 'index, follow',
            focusKeyword: seo.keywords?.[0] || '',
          }
        })
        .returning();
      seoSettings = upserted;
    } else {
      [seoSettings] = await this.db.select().from(seoSettingsTable).where(eq(seoSettingsTable.pageId, post.id));
    }

    let categoryName = '';
    if (post.categoryId) {
      const [cat] = await this.db
        .select({ name: blogCategoriesTable.name })
        .from(blogCategoriesTable)
        .where(eq(blogCategoriesTable.id, post.categoryId));
      if (cat) categoryName = cat.name;
    }

    const postData = post as any;
    postData.categories = categoryName ? [categoryName] : [];
    postData.seo = {
      title: seoSettings?.metaTitle || '',
      description: seoSettings?.metaDescription || '',
      canonicalUrl: seoSettings?.canonicalUrl || '',
      robotsMeta: seoSettings?.robotsMeta || 'index, follow',
      keywords: seoSettings?.focusKeyword ? [seoSettings.focusKeyword] : [],
    };
    return postData;
  }

  async delete(id: ID): Promise<void> {
    await this.db.delete(blogPostsTable).where(eq(blogPostsTable.id, id as any));
  }
}
