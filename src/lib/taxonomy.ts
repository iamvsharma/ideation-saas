import { initTaxonomy } from "@taxonomy/init";
import { InMemoryCategoryRepository, InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";
import { DrizzleTagRepository } from "./taxonomy/drizzle-tag.repository";

// 1. Instantiate Concrete Adapters
const tagRepository = new DrizzleTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();

// 2. Initialize pluggable Standalone Subsystem
export const taxonomy = initTaxonomy({
  config: {
    maxTags: 15,
    allowCreate: true
  },
  repositories: {
    tagRepository,
    categoryRepository,
    metadataRepository
  },
  onTelemetryReport: (performanceMap, totalBootTimeMs) => {
    console.log(`[Taxonomy Telemetry]: Bootstrapped standalone cleanly in ${totalBootTimeMs}ms`);
  }
});

export const { tagService, categoryService, metadataService } = taxonomy.services;
