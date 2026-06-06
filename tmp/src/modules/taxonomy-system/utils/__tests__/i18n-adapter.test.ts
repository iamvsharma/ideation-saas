import { ZodI18nAdapter } from "../i18n-adapter";
import { taxonomyMetadataSchema } from "../../domain/metadata.model";
import { tagSchema } from "../../domain/tag.model";

describe("ZodI18nAdapter Utility", () => {
  it("should format and translate fields from a ZodError dynamically", () => {
    const invalidPayload = {
      authorId: "", // triggers too_small error
      canonicalUrl: "invalid-url", // triggers invalid_string error
    };

    const parseResult = taxonomyMetadataSchema.safeParse(invalidPayload);
    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const mockTranslations: Record<string, string> = {
        "taxonomy.validation.authorId.too_small": "L'auteur est obligatoire.",
        "taxonomy.validation.canonicalUrl.invalid_string": "L'URL est invalide.",
      };

      const mockTranslate = (key: string, fallback: string): string => {
        return mockTranslations[key] !== undefined ? mockTranslations[key] : fallback;
      };

      const formattedErrors = ZodI18nAdapter.formatFieldErrors(
        parseResult.error,
        mockTranslate
      );

      expect(formattedErrors.authorId?.[0]).toBe("L'auteur est obligatoire.");
      expect(formattedErrors.canonicalUrl?.[0]).toBe("L'URL est invalide.");
    }
  });

  it("should dynamically bind custom ErrorMap translations during safeParseWithLocale execution", () => {
    const invalidPayload = {
      authorId: "",
      canonicalUrl: "invalid-url",
    };

    const mockTranslations: Record<string, string> = {
      "taxonomy.validation.authorId.too_small": "L'auteur est obligatoire.",
      "taxonomy.validation.canonicalUrl.invalid_string": "L'URL est invalide.",
    };

    const mockTranslate = (key: string, fallback: string): string => {
      return mockTranslations[key] !== undefined ? mockTranslations[key] : fallback;
    };

    const parseResult = ZodI18nAdapter.safeParseWithLocale(
      taxonomyMetadataSchema,
      invalidPayload,
      mockTranslate
    );

    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const fieldErrors = parseResult.error.flatten().fieldErrors;
      expect(fieldErrors.authorId?.[0]).toBe("L'auteur est obligatoire.");
      expect(fieldErrors.canonicalUrl?.[0]).toBe("L'URL est invalide.");
    }
  });

  it("should validate and translate tag schema validation violations using safeParseWithLocale", () => {
    const invalidTagPayload = {
      id: "tag-123",
      name: "A".repeat(51), // too_big
      slug: "invalid_slug!", // invalid_string
      createdAt: new Date(),
    };

    const mockTranslations: Record<string, string> = {
      "taxonomy.validation.name.too_big": "Le nom du tag ne doit pas dépasser 50 caractères.",
      "taxonomy.validation.slug.invalid_string": "Le slug du tag est invalide.",
    };

    const mockTranslate = (key: string, fallback: string): string => {
      return mockTranslations[key] !== undefined ? mockTranslations[key] : fallback;
    };

    const parseResult = ZodI18nAdapter.safeParseWithLocale(
      tagSchema,
      invalidTagPayload,
      mockTranslate
    );

    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const fieldErrors = parseResult.error.flatten().fieldErrors;
      expect(fieldErrors.name?.[0]).toBe("Le nom du tag ne doit pas dépasser 50 caractères.");
      expect(fieldErrors.slug?.[0]).toBe("Le slug du tag est invalide.");
    }
  });
});
