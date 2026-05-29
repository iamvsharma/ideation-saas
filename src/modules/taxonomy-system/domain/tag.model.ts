import { z } from "zod";
import { seoMetadataSchema } from "./category.model";

/**
 * Enterprise-grade, multi-tenant taxonomy tag validator.
 * Combines standard Tag properties with strict security boundaries,
 * serialisation-safe timestamps, color validations, status configurations, and SEO metadata.
 * 
 * Configured with full CRUD boundary compatibility.
 */
export const tagSchema = z.object({
  /** Unique tag identifier (UUID v4 or standard catalog token string) */
  id: z
    .string()
    .trim()
    .uuid()
    .or(z.string().trim().min(1)),

  /** Tenant isolation identifier ensuring data security across tenant namespaces */
  tenantId: z
    .string()
    .trim()
    .min(1)
    .optional(),

  /** Human-readable tag display name (e.g. "Next.js Architecture") */
  name: z
    .string()
    .trim()
    .min(1)
    .max(50),

  /** URL-safe SEO friendly slug generated from name (e.g. "nextjs-architecture") */
  slug: z
    .string()
    .trim()
    .min(1)
    .max(60)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),

  /** 
   * Optional HEX color code (#FFF, #FFFFFF) for frontend display pill rendering.
   * Preprocessed to transform empty strings ("") to undefined to bypass HEX check.
   */
  color: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z
      .string()
      .trim()
      .regex(/^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/)
      .optional()
  ),

  /** Optional rich description meta used for tag-specific CMS landing directories */
  description: z
    .string()
    .trim()
    .max(200)
    .optional(),

  /** Visual status of tag governing visibility in dashboards and frontend selectors */
  status: z.enum(["active", "draft", "archived"]).optional(),

  /** Optional discriminator to isolate tag categories (e.g. "industry", "editorial") */
  type: z
    .string()
    .trim()
    .max(50)
    .optional(),

  /** SEO Metadata overrides for high-traffic tag directory routes */
  seoMetadata: seoMetadataSchema.optional(),

  /** Analytics counter reflecting total active entity associations */
  usageCount: z
    .number()
    .int()
    .nonnegative()
    .default(0),

  /** Serialized-safe creation timestamp */
  createdAt: z.union([z.date(), z.string().datetime()]),

  /** Serialized-safe last update timestamp */
  updatedAt: z.union([z.date(), z.string().datetime()]).optional(),
});

/**
 * Reusable taxonomy unit.
 * Designed for cross-entity organization, SEO indexing, and structured search discovery.
 */
export type Tag = z.infer<typeof tagSchema>;

/**
 * Zod Schema to validate incoming Tag creation payloads (C in CRUD).
 * Omits auto-generated auditing dates and requires lookup targets.
 */
export const createTagSchema = tagSchema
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
    status: z
      .enum(["active", "draft", "archived"])
      .default("active"),
    usageCount: z
      .number()
      .int()
      .nonnegative()
      .default(0),
  });

/**
 * DTO Payload typing for tag creation operations.
 */
export type CreateTagInput = z.infer<typeof createTagSchema>;

/**
 * Zod Schema to validate incoming Tag update payloads (U in CRUD).
 * Enforces strict presence of lookup identifiers while allowing partial parameter edits.
 */
export const updateTagSchema = createTagSchema
  .partial()
  .extend({
    id: z
      .string()
      .trim()
      .uuid(),
  });

/**
 * DTO Payload typing for tag update operations.
 */
export type UpdateTagInput = z.infer<typeof updateTagSchema>;

/**
 * Zod Schema to validate incoming Tag fetch queries (R in CRUD).
 * Enforces correct lookup criteria and optional isolation boundaries.
 */
export const getTagSchema = z.object({
  id: z
    .string()
    .trim()
    .uuid()
    .optional(),
  slug: z
    .string()
    .trim()
    .min(1)
    .optional(),
  tenantId: z
    .string()
    .trim()
    .min(1)
    .optional(),
});

/**
 * DTO Payload typing for tag fetch operations.
 */
export type GetTagInput = z.infer<typeof getTagSchema>;

/**
 * Zod Schema to validate incoming Tag delete commands (D in CRUD).
 * Secures multi-tenant boundaries during resource deletions.
 */
export const deleteTagSchema = z.object({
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
 * DTO Payload typing for tag deletion operations.
 */
export type DeleteTagInput = z.infer<typeof deleteTagSchema>;

/**
 * Dynamic translator function interface for tag validation.
 * Takes a specific i18n validation key and standard fallback, returning the localized error string.
 */
export type TagSchemaTranslator = (key: string, defaultMessage: string) => string;

/**
 * Factory to construct a custom ZodErrorMap integrated with dynamic i18n translators.
 * Enables SaaS client applications to translate schema errors on the fly based on active browser locales.
 * 
 * @param translate - Dynamic translation function from the outer application (e.g. next-intl, i18next)
 * @returns A custom ZodErrorMap
 */
export const createTagErrorMap = (
  translate: TagSchemaTranslator
): z.ZodErrorMap => {
  return (issue, ctx) => {
    const fieldName = issue.path.join(".") || "global";

    // Handle invalid_union specifically by generating a distinct translation path
    if (issue.code === z.ZodIssueCode.invalid_union) {
      const translationKey = `taxonomy.tag.validation.${fieldName}.invalid_union`;
      const translatedMessage = translate(
        translationKey,
        issue.message || "Invalid input combination"
      );
      return { message: translatedMessage };
    }

    // Intercept Regex regular expression validations specifically to provide precise translation keys
    if (issue.code === z.ZodIssueCode.invalid_string && issue.validation === "regex") {
      const translationKey = `taxonomy.tag.validation.${fieldName}.invalid_regex`;
      const fallbackKey = `taxonomy.tag.validation.${fieldName}.invalid_string`;
      
      let translatedMessage = translate(translationKey, "");
      if (!translatedMessage) {
        translatedMessage = translate(
          fallbackKey,
          issue.message || ctx.defaultError
        );
      }
      return { message: translatedMessage };
    }

    // Generate standard translation key path based on validated property name and error code
    const translationKey = `taxonomy.tag.validation.${fieldName}.${issue.code}`;
    const translatedMessage = translate(
      translationKey,
      issue.message || ctx.defaultError
    );
    return { message: translatedMessage };
  };
};
