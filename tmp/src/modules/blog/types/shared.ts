/**
 * Generic ID type to support UUIDs, CUIDs, or Integers.
 */
export type ID = string | number;

/**
 * Branded type for Slugs to ensure URL safety.
 */
export type Slug = string;

/**
 * Standard timestamp interface for all auditable entities.
 */
export interface Timestamps {
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
  deletedAt?: Date;
}
