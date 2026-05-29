import { tagSchema, createTagErrorMap } from "../tag.model";

describe("Taxonomy Tag Model & i18n Translation Adapter", () => {
  it("should validate a correct tag payload successfully", () => {
    const validPayload = {
      id: "tag-123",
      name: "React Development",
      slug: "react-development",
      color: "#00FF00",
      description: "Comprehensive guides to react and framework architectures",
      usageCount: 5,
      createdAt: new Date(),
    };

    const parseResult = tagSchema.safeParse(validPayload);
    expect(parseResult.success).toBe(true);
  });

  it("should validate a correct tag payload with advanced SEO metadata and status fields successfully", () => {
    const advancedPayload = {
      id: "tag-456",
      name: "Tailwind Styling",
      slug: "tailwind-styling",
      status: "active" as const,
      type: "styling",
      seoMetadata: {
        metaTitle: "Tailwind CSS Styling Tutorials & Articles",
        metaDescription: "Master Tailwind utility classes and responsive layouts.",
        keywords: ["tailwind", "css", "styling"],
      },
      createdAt: new Date(),
    };

    const parseResult = tagSchema.safeParse(advancedPayload);
    expect(parseResult.success).toBe(true);
  });

  it("should reject tag display names exceeding 50 characters", () => {
    const longNamePayload = {
      id: "tag-123",
      name: "A".repeat(51), // invalid length
      slug: "invalid-name",
      createdAt: new Date(),
    };

    const parseResult = tagSchema.safeParse(longNamePayload);
    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.name?.[0]).toBe("String must contain at most 50 character(s)");
    }
  });

  it("should reject malformed HEX color codes", () => {
    const invalidColorPayload = {
      id: "tag-123",
      name: "Web Dev",
      slug: "web-dev",
      color: "not-a-hex-code", // triggers format error
      createdAt: new Date(),
    };

    const parseResult = tagSchema.safeParse(invalidColorPayload);
    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.color?.[0]).toBe("Invalid");
    }
  });

  it("should intercept errors and dynamically translate them using the custom i18n ZodErrorMap factory", () => {
    const mockTranslations: Record<string, string> = {
      "taxonomy.tag.validation.name.too_big": "Le nom du tag ne doit pas dépasser 50 caractères.",
      "taxonomy.tag.validation.color.invalid_string": "Le format de la couleur HEX est invalide.",
    };

    const mockTranslate = (key: string, fallback: string): string => {
      return mockTranslations[key] !== undefined ? mockTranslations[key] : fallback;
    };

    const customErrorMap = createTagErrorMap(mockTranslate);

    const invalidPayload = {
      id: "tag-123",
      name: "A".repeat(51), // too_big
      slug: "web-dev",
      color: "not-a-hex-code", // invalid_string
      createdAt: new Date(),
    };

    const parseResult = tagSchema.safeParse(invalidPayload, {
      errorMap: customErrorMap,
    });

    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.name?.[0]).toBe("Le nom du tag ne doit pas dépasser 50 caractères.");
      expect(errorMap.color?.[0]).toBe("Le format de la couleur HEX est invalide.");
    }
  });
});
