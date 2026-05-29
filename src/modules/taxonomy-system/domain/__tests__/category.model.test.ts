import { categorySchema, createCategoryErrorMap } from "../category.model";

describe("Category Model & i18n Translation Adapter", () => {
  it("should validate a correct category payload successfully", () => {
    const validPayload = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      tenantId: "my-saas-tenant",
      name: "React Frameworks",
      slug: "react-frameworks",
      level: 0,
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const parseResult = categorySchema.safeParse(validPayload);
    expect(parseResult.success).toBe(true);
  });

  it("should reject invalid fields with highly specific custom error messages", () => {
    const invalidPayload = {
      id: "", // triggers min too_small error
      tenantId: "", // triggers min too_small error
      name: "", // triggers min too_small error
      slug: "React Frameworks!!", // triggers invalid_string regex error
      level: -1, // triggers too_small error
      status: "invalid-status", // triggers invalid_enum_value error
      createdAt: "not-a-date",
      updatedAt: "not-a-date",
    };

    const parseResult = categorySchema.safeParse(invalidPayload);
    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.tenantId?.[0]).toBe(
        "String must contain at least 1 character(s)"
      );
      expect(errorMap.name?.[0]).toBe(
        "String must contain at least 1 character(s)"
      );
      expect(errorMap.slug?.[0]).toBe("Invalid");
      expect(errorMap.level?.[0]).toBe(
        "Number must be greater than or equal to 0"
      );
      expect(errorMap.status?.[0]).toBe(
        "Invalid enum value. Expected 'active' | 'draft' | 'archived', received 'invalid-status'"
      );
    }
  });

  it("should intercept errors and dynamically translate them using the custom i18n ZodErrorMap factory", () => {
    const mockTranslations: Record<string, string> = {
      "taxonomy.validation.name.too_small": "Le nom de la catégorie est obligatoire.",
      "taxonomy.validation.tenantId.too_small": "L'identifiant du locataire est obligatoire.",
    };

    // A mock translator function resembling standard i18next / next-intl calls
    const mockTranslate = (key: string, fallback: string): string => {
      return mockTranslations[key] !== undefined ? mockTranslations[key] : fallback;
    };

    const customErrorMap = createCategoryErrorMap(mockTranslate);

    const invalidPayload = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      tenantId: "", // triggers too_small error
      name: "", // triggers too_small error
      slug: "react",
      level: 0,
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const parseResult = categorySchema.safeParse(invalidPayload, {
      errorMap: customErrorMap,
    });

    expect(parseResult.success).toBe(false);

    if (!parseResult.success) {
      const errorMap = parseResult.error.flatten().fieldErrors;
      expect(errorMap.name?.[0]).toBe("Le nom de la catégorie est obligatoire.");
      expect(errorMap.tenantId?.[0]).toBe("L'identifiant du locataire est obligatoire.");
    }
  });
});
