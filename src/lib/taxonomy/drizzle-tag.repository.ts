import { db } from '@/db/drizzle';
import { eq, like, or, sql } from 'drizzle-orm';
import { taxonomyTagsTable } from '@/db/schema/taxonomy.schema';
import { TagRepository } from '@taxonomy/repository/tag.repository';
import { Tag } from '@taxonomy/domain/tag.model';

export class DrizzleTagRepository implements TagRepository {
  async create(tag: Tag): Promise<Tag> {
    const [inserted] = await db.insert(taxonomyTagsTable).values({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      usageCount: tag.usageCount,
      createdAt: new Date(tag.createdAt),
      updatedAt: new Date(tag.createdAt)
    }).returning();
    
    return {
      id: inserted.id,
      name: inserted.name,
      slug: inserted.slug,
      usageCount: inserted.usageCount,
      createdAt: inserted.createdAt
    };
  }

  async findAll(): Promise<Tag[]> {
    return db.select().from(taxonomyTagsTable);
  }

  async findById(id: string): Promise<Tag | null> {
    const [tag] = await db.select().from(taxonomyTagsTable)
      .where(eq(taxonomyTagsTable.id, id))
      .limit(1);
    return tag || null;
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    const [tag] = await db.select().from(taxonomyTagsTable)
      .where(eq(taxonomyTagsTable.slug, slug))
      .limit(1);
    return tag || null;
  }

  async search(query: string): Promise<Tag[]> {
    return db.select().from(taxonomyTagsTable)
      .where(
        or(
          like(taxonomyTagsTable.name, `%${query}%`),
          like(taxonomyTagsTable.slug, `%${query}%`)
        )
      );
  }

  async updateUsage(tagId: string): Promise<void> {
    await db.update(taxonomyTagsTable)
      .set({
        usageCount: sql`${taxonomyTagsTable.usageCount} + 1`,
        updatedAt: new Date()
      })
      .where(eq(taxonomyTagsTable.id, tagId));
  }
}
