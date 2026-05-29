import { z } from "zod";

/**
 * Reusable client-side Zod translation adapter.
 * Bridges Zod validators with i18n libraries (like next-intl, react-i18next, or custom dictionaries).
 */
export class ZodI18nAdapter {
  /**
   * Formats a Zod validation error into a clean, localized key-value map
   * of field paths to translated error messages.
   * 
   * @param error - The ZodError thrown by safeParse
   * @param translate - Dynamic translator function
   * @returns Key-value map of field names to translated messages
   */
  static formatFieldErrors(
    error: z.ZodError,
    translate: (key: string, defaultMessage: string) => string
  ): Record<string, string[]> {
    const fieldErrors: Record<string, string[]> = {};

    for (const issue of error.issues) {
      const fieldName = issue.path.join(".") || "global";
      
      // Look up hierarchy of translation keys (specific field key vs fallback code key)
      const specificKey = `taxonomy.validation.${fieldName}.${issue.code}`;
      const fallbackKey = `taxonomy.validation.rules.${issue.code}`;

      let message = translate(specificKey, "");
      if (!message) {
        message = translate(fallbackKey, issue.message);
      }

      if (!fieldErrors[fieldName]) {
        fieldErrors[fieldName] = [];
      }
      fieldErrors[fieldName].push(message);
    }

    return fieldErrors;
  }

  /**
   * Executes type-safe parsing with dynamic i18n translations.
   * Binds the translation layer dynamically during schema parsing runs.
   * 
   * @param schema - Zod Schema to parse against
   * @param data - The raw input payload
   * @param translate - Dynamic translator function
   */
  static safeParseWithLocale<T extends z.ZodTypeAny>(
    schema: T,
    data: unknown,
    translate: (key: string, defaultMessage: string) => string
  ): z.SafeParseReturnType<z.input<T>, z.output<T>> {
    const customErrorMap: z.ZodErrorMap = (issue, ctx) => {
      const fieldName = issue.path.join(".") || "global";
      
      // Union validation requires specific translation keys
      if (issue.code === z.ZodIssueCode.invalid_union) {
        const unionKey = `taxonomy.validation.${fieldName}.invalid_union`;
        return { message: translate(unionKey, issue.message || "Invalid input combination") };
      }

      const translationKey = `taxonomy.validation.${fieldName}.${issue.code}`;
      const translatedMessage = translate(
        translationKey,
        issue.message || ctx.defaultError
      );
      return { message: translatedMessage };
    };

    return schema.safeParse(data, { errorMap: customErrorMap });
  }
}
