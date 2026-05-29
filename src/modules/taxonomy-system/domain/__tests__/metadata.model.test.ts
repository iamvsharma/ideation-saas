import {
  taxonomyMetadataSchema,
  createMetadataErrorMap,
  getTaxonomyMetadataSchema,
  deleteTaxonomyMetadataSchema,
} from "../metadata.model";

describe("Taxonomy Metadata Model & i18n Translation Adapter", () => {
  it("should validate a correct metadata payload successfully", () => {
    const validPayload = {
      authorId: "user-123",
      seoTitle: "Elite Next.js Architectures",
      seoDescription: "A deep dive into clean architectures...",
      canonicalUrl: "https://myblog.com/elite-nextjs",
      featuredImage: "https://myblog.com/assets/banner.png",
      thumbnail: "https://myblog.com/assets/thumb.png",
    };

    const parseResult = taxonomyMetadataSchema.safeParse(validPayload);
    expect(parseResult.success).toBe(true);
  });

  it("should gracefully transform empty string inputs into undefined to pass optional URL checks", () => {
    const payloadWithEmptyStrings = {
      authorId: "user-123",
      seoTitle: "",
      seoDescription: "",
      canonicalUrl: "", // should be transformed to undefined
      featuredImage: "", // should be transformed to undefined
      thumbnail: "", // should be transformed to undefined
    };

    const parseResult = taxonomyMetadataSchema.safeParse(payloadWithEmptyStrings);
    expect(parseResult.success).toBe(true);

    if (parseResult.success) {
      expect(parseResult.data.canonicalUrl).toBeUndefined();
      expect(parseResult.data.featuredImage).toBeUndefined();
      expect(parseResult.data.thumbnail).toBeUndefined();
    }
  });

  it("should reject invalid fields with default Zod error messages", () => {
    const invalidPayload = {
      authorId: "",
      canonicalUrl: "invalid-url-format", // triggers url format error
      featuredImage: "invalid-url-format", // triggers url format error
    };

    const parseResult = taxonomyMetadataSchema.safeParse(invalidPayload);
    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.authorId?.[0]).toBe("String must contain at least 1 character(s)");
      expect(errorMap.canonicalUrl?.[0]).toBe("Invalid url");
      expect(errorMap.featuredImage?.[0]).toBe("Invalid url");
    }
  });

  it("should intercept errors and dynamically translate them using the custom i18n ZodErrorMap factory", () => {
    const mockTranslations: Record<string, string> = {
      "taxonomy.metadata.validation.authorId.too_small": "L'identifiant de l'auteur est obligatoire.",
      "taxonomy.metadata.validation.canonicalUrl.invalid_string": "L'URL canonique doit être valide.",
    };

    const mockTranslate = (key: string, fallback: string): string => {
      return mockTranslations[key] !== undefined ? mockTranslations[key] : fallback;
    };

    const customErrorMap = createMetadataErrorMap(mockTranslate);

    const invalidPayload = {
      authorId: "", // too_small
      canonicalUrl: "invalid-url-format", // invalid_string
    };

    const parseResult = taxonomyMetadataSchema.safeParse(invalidPayload, {
      errorMap: customErrorMap,
    });

    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.authorId?.[0]).toBe("L'identifiant de l'auteur est obligatoire.");
      expect(errorMap.canonicalUrl?.[0]).toBe("L'URL canonique doit être valide.");
    }
  });

  describe("Get and Delete CRUD Schemas", () => {
    it("should validate a correct get query payload successfully", () => {
      const validQuery = {
        postId: "post-456",
        tenantId: "my-tenant",
      };
      const result = getTaxonomyMetadataSchema.safeParse(validQuery);
      expect(result.success).toBe(true);
    });

    it("should reject a get query without a postId", () => {
      const invalidQuery = {
        tenantId: "my-tenant",
      };
      const result = getTaxonomyMetadataSchema.safeParse(invalidQuery);
      expect(result.success).toBe(false);
    });

    it("should validate a correct delete command payload successfully", () => {
      const validCommand = {
        postId: "post-456",
        tenantId: "my-tenant",
      };
      const result = deleteTaxonomyMetadataSchema.safeParse(validCommand);
      expect(result.success).toBe(true);
    });

    it("should reject a delete command without a tenantId (enforces tenant isolation boundary)", () => {
      const invalidCommand = {
        postId: "post-456",
      };
      const result = deleteTaxonomyMetadataSchema.safeParse(invalidCommand);
      expect(result.success).toBe(false);
    });
  });
});
