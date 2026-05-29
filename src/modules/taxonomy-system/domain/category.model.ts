import { z } from "zod";

/**
 * Standard Zod Schema for category SEO metadata.
 * Optimizes Google and search engine indexings for dynamic catalog landing routes.
 */
export const seoMetadataSchema = z.object({
  metaTitle: z
    .string()
    .trim()
    .max(70)
    .optional(),
  metaDescription: z
    .string()
    .trim()
    .max(160)
    .optional(),
  keywords: z
    .array(
      z
        .string()
        .trim()
    )
    .max(10)
    .optional(),
});

/**
 * Rich SEO Metadata type inferred from the Zod Schema.
 */
export type SeoMetadata = z.infer<typeof seoMetadataSchema>;

/**
 * Enterprise-grade, multi-tenant taxonomy validator.
 * Combines standard Category properties with strict security boundaries,
 * flexible serializations, status configurations, and metadata contexts.
 * 
 * Delegates error mapping to createCategoryErrorMap for dynamic multi-lingual translations.
 */
export const categorySchema = z.object({
  /** Unique category identifier (UUID v4 or standard catalog token string) */
  id: z
    .string()
    .trim()
    .uuid()
    .or(z.string().trim().min(1)),

  /** Tenant isolation identifier ensuring data security across tenant namespaces */
  tenantId: z
    .string()
    .trim()
    .min(1),

  /** Human-readable category display title (e.g. "React Frameworks") */
  name: z
    .string()
    .trim()
    .min(1)
    .max(100),

  /** URL-safe SEO friendly slug generated from name (e.g. "react-frameworks") */
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  /** Reference to parent category identifier (undefined or null signifies root level) */
  parentId: z
    .string()
    .trim()
    .uuid()
    .or(z.string().trim().min(1))
    .optional(),

  /** Depth level in hierarchical ancestry tree (0 = root, 1 = child, etc.) */
  level: z
    .number()
    .int()
    .nonnegative(),

  /** Visual status of category governing display in catalogs and listings */
  status: z.enum(["active", "draft", "archived"]),

  /** Optional discriminator to distinguish between different taxonomy kinds (e.g. "product", "article") */
  type: z
    .string()
    .trim()
    .max(50)
    .optional(),

  /** Rich description metadata used for directory landing descriptions and cards */
  description: z
    .string()
    .trim()
    .max(500)
    .optional(),

  /** SEO Metadata overrides for standard crawlers */
  seoMetadata: seoMetadataSchema.optional(),

  /** Serialized-safe creation timestamp */
  createdAt: z.union([z.date(), z.string().datetime()]),

  /** Serialized-safe last update timestamp */
  updatedAt: z.union([z.date(), z.string().datetime()]),
});

/**
 * Hierarchical taxonomy organization unit.
 * Supports parent-child nested tracking for multi-tier CMS catalog systems.
 */
export type Category = z.infer<typeof categorySchema>;

/**
 * Zod Schema to validate incoming Category creation payloads.
 */
export const createCategorySchema = categorySchema
  .omit({
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    id: z
      .string()
      .trim()
      .uuid()
      .optional(),
    level: z
      .number()
      .int()
      .nonnegative()
      .default(0),
    status: z
      .enum(["active", "draft", "archived"])
      .default("active"),
  });

/**
 * DTO Payload typing for category creation operations.
 */
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;

/**
 * Zod Schema to validate incoming Category update payloads.
 */
export const updateCategorySchema = createCategorySchema
  .partial()
  .extend({
    id: z
      .string()
      .trim()
      .uuid(),
    tenantId: z
      .string()
      .trim()
      .min(1),
  });

/**
 * DTO Payload typing for category update operations.
 */
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

/**
 * Dynamic translator function interface.
 * Takes a specific i18n validation key and standard fallback, returning the localized error string.
 */
export type SchemaTranslator = (key: string, defaultMessage: string) => string;

/**
 * Factory to construct a custom ZodErrorMap integrated with dynamic i18n translators.
 * Enables SaaS client applications to translate schema errors on the fly based on active browser locales.
 * 
 * @param translate - Dynamic translation function from the outer application (e.g. next-intl, i18next)
 * @returns A custom ZodErrorMap
 */
export const createCategoryErrorMap = (
  translate: SchemaTranslator
): z.ZodErrorMap => {
  return (issue, ctx) => {
    const fieldName = issue.path.join(".") || "global";

    // Handle invalid_union specifically by generating a distinct translation path
    if (issue.code === z.ZodIssueCode.invalid_union) {
      const translationKey = `taxonomy.validation.${fieldName}.invalid_union`;
      const translatedMessage = translate(
        translationKey,
        issue.message || "Invalid input combination"
      );
      return { message: translatedMessage };
    }

    // Generate standard translation key path based on validated property name and error code
    const translationKey = `taxonomy.validation.${fieldName}.${issue.code}`;
    const translatedMessage = translate(
      translationKey,
      issue.message || ctx.defaultError
    );
    return { message: translatedMessage };
  };
};
