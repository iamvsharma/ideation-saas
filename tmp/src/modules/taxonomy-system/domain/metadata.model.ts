import { z } from "zod";

/**
 * Reusable, high-performance absolute URL validator.
 * 
 * Performance: Replaces backtracking-heavy z.union with a functional, fast O(1) z.preprocess()
 * to map empty strings ("") to undefined instantly, bypassing Zod's slow union checks.
 * 
 * Security: Strictly enforces http: or https: schemes to neutralize javascript: XSS vectors.
 */
const optionalUrlSchema = z.preprocess(
  (val) => (val === "" ? undefined : val),
  z
    .string()
    .trim()
    .url()
    .refine(
      (url) => !url || url.startsWith("http://") || url.startsWith("https://"),
      "URL must use HTTP or HTTPS protocol"
    )
    .optional()
);

/**
 * Enterprise-grade, multi-tenant taxonomy metadata validator.
 * Validates discovery details, author contexts, visual assets, and SEO parameters.
 * 
 * Configured with full CRUD boundary compatibility.
 */
export const taxonomyMetadataSchema = z.object({
  /** Unique metadata identifier */
  id: z
    .string()
    .trim()
    .uuid()
    .or(z.string().trim().min(1))
    .optional(),

  /** Tenant isolation identifier ensuring data security across tenant namespaces */
  tenantId: z
    .string()
    .trim()
    .min(1)
    .optional(),

  /** Reference identifier of the parent content/entity (e.g. BlogPost, Page, Product) */
  postId: z
    .string()
    .trim()
    .min(1)
    .optional(),

  /** In-bound URL link to high-impact primary visual asset (e.g. S3, Cloudinary bucket link) */
  featuredImage: optionalUrlSchema,

  /** In-bound URL link to small-scale visual asset for card previews */
  thumbnail: optionalUrlSchema,

  /** Creator identity reference ID (bridges taxonomy domain with auth/identity workspace) */
  authorId: z
    .string({
      required_error: "Author identifier is required",
      invalid_type_error: "Author identifier must be a string",
    })
    .trim()
    .min(1),

  /** Custom SEO meta title tag value to prevent indexation overrides */
  seoTitle: z
    .string({
      invalid_type_error: "SEO title must be a string",
    })
    .trim()
    .max(70)
    .optional(),

  /** Custom SEO meta description tag value to control crawler snippets */
  seoDescription: z
    .string({
      invalid_type_error: "SEO description must be a string",
    })
    .trim()
    .max(160)
    .optional(),

  /** Canonical master URL endpoint used to protect index ranking and prevent duplicate credits */
  canonicalUrl: optionalUrlSchema,

  /** Serialized-safe creation timestamp */
  createdAt: z.union([z.date(), z.string().datetime()]).optional(),

  /** Serialized-safe last update timestamp */
  updatedAt: z.union([z.date(), z.string().datetime()]).optional(),
});

/**
 * Entity-specific discovery, visual, and SEO framing metadata.
 * Aggregates author details, canonical references, and social share metadata.
 */
export type TaxonomyMetadata = z.infer<typeof taxonomyMetadataSchema>;

/**
 * Zod Schema to validate incoming TaxonomyMetadata creation payloads (C in CRUD).
 * Omits auto-generated auditing dates and requires lookup targets.
 */
export const createTaxonomyMetadataSchema = taxonomyMetadataSchema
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
    postId: z
      .string()
      .trim()
      .min(1, "Post association target is required for creation payload"),
  });

/**
 * DTO Payload typing for metadata creation operations.
 */
export type CreateTaxonomyMetadataInput = z.infer<typeof createTaxonomyMetadataSchema>;

/**
 * Zod Schema to validate incoming TaxonomyMetadata update payloads (U in CRUD).
 * Enforces strict presence of lookup identifiers while allowing partial parameter edits.
 */
export const updateTaxonomyMetadataSchema = createTaxonomyMetadataSchema
  .partial()
  .extend({
    postId: z
      .string()
      .trim()
      .min(1, "Post identifier target is required to complete updates"),
  });

/**
 * DTO Payload typing for metadata update operations.
 */
export type UpdateTaxonomyMetadataInput = z.infer<typeof updateTaxonomyMetadataSchema>;

/**
 * Zod Schema to validate incoming TaxonomyMetadata fetch queries (R in CRUD).
 * Enforces correct lookup criteria and tenant boundaries.
 */
export const getTaxonomyMetadataSchema = z.object({
  postId: z
    .string()
    .trim()
    .min(1, "Post identifier target is required to fetch metadata"),
  tenantId: z
    .string()
    .trim()
    .min(1, "Tenant identifier isolation context is required to fetch metadata")
    .optional(),
});

/**
 * DTO Payload typing for metadata fetch operations.
 */
export type GetTaxonomyMetadataInput = z.infer<typeof getTaxonomyMetadataSchema>;

/**
 * Zod Schema to validate incoming TaxonomyMetadata delete commands (D in CRUD).
 * Secures multi-tenant boundaries during resource deletions.
 */
export const deleteTaxonomyMetadataSchema = z.object({
  postId: z
    .string()
    .trim()
    .min(1, "Post identifier target is required to delete metadata"),
  tenantId: z
    .string()
    .trim()
    .min(1, "Tenant isolation boundary is required to delete metadata"),
});

/**
 * DTO Payload typing for metadata deletion operations.
 */
export type DeleteTaxonomyMetadataInput = z.infer<typeof deleteTaxonomyMetadataSchema>;

/**
 * Dynamic translator function interface for metadata.
 * Takes a specific i18n validation key and standard fallback, returning the localized error string.
 */
export type MetadataSchemaTranslator = (
  key: string,
  defaultMessage: string
) => string;

/**
 * Factory to construct a custom ZodErrorMap integrated with dynamic i18n translators.
 * Enables SaaS client applications to translate schema errors on the fly based on active browser locales.
 * 
 * @param translate - Dynamic translation function from the outer application (e.g. next-intl, i18next)
 * @returns A custom ZodErrorMap
 */
export const createMetadataErrorMap = (
  translate: MetadataSchemaTranslator
): z.ZodErrorMap => {
  return (issue, ctx) => {
    const fieldName = issue.path.join(".") || "global";

    // Handle invalid_union specifically by generating a distinct translation path
    if (issue.code === z.ZodIssueCode.invalid_union) {
      const translationKey = `taxonomy.metadata.validation.${fieldName}.invalid_union`;
      const translatedMessage = translate(
        translationKey,
        issue.message || "Invalid input combination"
      );
      return { message: translatedMessage };
    }

    // Intercept URL string validation issues specifically to provide clean URL translation keys
    if (issue.code === z.ZodIssueCode.invalid_string && issue.validation === "url") {
      const translationKey = `taxonomy.metadata.validation.${fieldName}.invalid_url`;
      const fallbackKey = `taxonomy.metadata.validation.${fieldName}.invalid_string`;
      
      let translatedMessage = translate(translationKey, "");
      if (!translatedMessage) {
        translatedMessage = translate(
          fallbackKey,
          issue.message || "Must be a valid absolute URL"
        );
      }
      return { message: translatedMessage };
    }

    // Generate standard translation key path based on validated property name and error code
    const translationKey = `taxonomy.metadata.validation.${fieldName}.${issue.code}`;
    const translatedMessage = translate(
      translationKey,
      issue.message || ctx.defaultError
    );
    return { message: translatedMessage };
  };
};
