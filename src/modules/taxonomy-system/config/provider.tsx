"use client";

import React, { createContext, useContext, ReactNode, useMemo } from "react";
import { 
  TaxonomyConfig, 
  DEFAULT_TAXONOMY_CONFIG, 
  TaxonomyConfigSchema, 
  TaxonomyRepositoriesSchema 
} from "./config";
import { TagRepository } from "../repository/tag.repository";
import { CategoryRepository } from "../repository/category.repository";
import { MetadataRepository } from "../repository/metadata.repository";

interface TaxonomyContextType {
  repositories: {
    tags: TagRepository;
    categories: CategoryRepository;
    metadata: MetadataRepository;
  };
  config: TaxonomyConfig;
}

const TaxonomyContext = createContext<TaxonomyContextType | null>(null);

/**
 * Taxonomy Configuration Provider.
 * Allows parent applications to inject custom repository implementations 
 * and deep-merge partial configuration settings on app bootstrap.
 */
export const TaxonomyProvider = ({ 
  children, 
  repositories,
  config = {}
}: { 
  children: ReactNode; 
  repositories: TaxonomyContextType["repositories"];
  config?: Partial<TaxonomyConfig>;
}) => {
  // Destructure primitives to secure stable reference tracking in React's change detection engine
  const { maxTags, allowCreate, maxCategoryDepth, enableAI, enableSEO } = config;
  const { tags: tagsRepo, categories: categoriesRepo, metadata: metadataRepo } = repositories;

  // Merge default values with custom consumer overrides, updating only on primitive changes
  const mergedConfig = useMemo(() => {
    const merged = {
      ...DEFAULT_TAXONOMY_CONFIG,
      ...config
    };

    // Dynamic runtime validation to prevent invalid configuration injection
    const validationResult = TaxonomyConfigSchema.safeParse(merged);
    if (!validationResult.success) {
      console.warn(
        "Taxonomy Configuration Warning: dynamic parameters fall out of standard bounds.",
        validationResult.error.flatten().fieldErrors
      );
    }

    return merged;
  }, [maxTags, allowCreate, maxCategoryDepth, enableAI, enableSEO]);

  // Prevent parent re-renders from triggering cascade updates downstream
  const value = useMemo(() => {
    const repos = { tags: tagsRepo, categories: categoriesRepo, metadata: metadataRepo };

    // Dynamic runtime validation for injected repository ports
    const validationResult = TaxonomyRepositoriesSchema.safeParse(repos);
    if (!validationResult.success) {
      const errorMsg = `Taxonomy Architectural Error: Injected database repository adapters do not conform to expected interface signatures. Missing/Malformed: ${JSON.stringify(validationResult.error.flatten().fieldErrors)}`;
      
      console.error(errorMsg);

      // Capture error telemetry before aborting execution
      if (typeof window !== "undefined" && (window as any).Sentry) {
        (window as any).Sentry.captureMessage("Taxonomy integration error on bootstrap", {
          extra: validationResult.error.flatten().fieldErrors
        });
      }

      // Fail-fast in production to prevent integration regressions from hitting live deployments
      if (process.env.NODE_ENV === "production") {
        throw new Error(errorMsg);
      }
    }

    return {
      repositories: repos,
      config: mergedConfig
    };
  }, [tagsRepo, categoriesRepo, metadataRepo, mergedConfig]);

  // Render using React 19 native provider node
  return (
    <TaxonomyContext value={value}>
      {children}
    </TaxonomyContext>
  );
};

/**
 * Access hook for centralized configuration state.
 */
export const useTaxonomyConfig = () => {
  const context = useContext(TaxonomyContext);
  if (!context) {
    throw new Error("useTaxonomyConfig must be used within a TaxonomyProvider");
  }
  return context;
};
