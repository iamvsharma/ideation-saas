import { BlogConfig, PartialBlogConfig } from './config.types';
import { defaultConfig } from './blog.config';

/**
 * Merges a partial user configuration with the module defaults.
 * Supports deep merging for one level of nested objects.
 */
export function mergeBlogConfig(userConfig: PartialBlogConfig = {}): BlogConfig {
  const isProd = process.env.NODE_ENV === 'production';

  const merged: any = { ...defaultConfig };

  // Deep merge strategy for nested slices
  for (const key in userConfig) {
    const k = key as keyof BlogConfig;
    if (typeof userConfig[k] === 'object' && userConfig[k] !== null && !Array.isArray(userConfig[k])) {
      merged[k] = { 
        ...(defaultConfig[k] as object), 
        ...(userConfig[k] as object) 
      } as any;
    } else {
      merged[k] = userConfig[k] as any;
    }
  }

  // Environment-based overrides
  if (!isProd) {
    merged.revalidation.enableRevalidation = false; // Disable revalidation in dev
  }

  return merged;
}
