import { initTaxonomy, TaxonomyPlugin, createLoggerAdapter } from "@taxonomy/init";
import { InMemoryTagRepository, InMemoryCategoryRepository, InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";

/**
 * Pino-Compliant Structured Logger Mockup.
 * Ensures the demo is 100% compile-safe and instantly runnable in host next.js
 * workspaces without forcing external pino library installations.
 */
const pinoLogger = {
  info: (objOrMsg: unknown, msg?: string) => {
    if (typeof objOrMsg === "string") {
      console.log(`[Pino INFO]: ${objOrMsg}`);
    } else {
      console.log(`[Pino INFO]: ${msg || ""} ${JSON.stringify(objOrMsg)}`);
    }
  },
  warn: (objOrMsg: unknown, msg?: string) => {
    if (typeof objOrMsg === "string") {
      console.warn(`[Pino WARN]: ${objOrMsg}`);
    } else {
      console.warn(`[Pino WARN]: ${msg || ""} ${JSON.stringify(objOrMsg)}`);
    }
  },
  error: (objOrMsg: unknown, msg?: string) => {
    if (typeof objOrMsg === "string") {
      console.error(`[Pino ERROR]: ${objOrMsg}`);
    } else {
      console.error(`[Pino ERROR]: ${msg || ""} ${JSON.stringify(objOrMsg)}`);
    }
  }
};

// 1. Instantiate Concrete Adapters
const tagRepository = new InMemoryTagRepository();
const categoryRepository = new InMemoryCategoryRepository();
const metadataRepository = new InMemoryMetadataRepository();

// 2. Optional Plugin (Auditing Middleware Decorator example)
const auditLogPlugin: TaxonomyPlugin = {
  name: "AuditLogger",
  onInitialize: (services) => {
    pinoLogger.info("Taxonomy Core Initialized successfully.");
  },
  extendServices: (services) => {
    const originalCreateTag = services.tagService.createTag;
    
    // Wrap standard createTag with dynamic auditing console logger
    services.tagService.createTag = async (name: string) => {
      pinoLogger.info({ tagName: name }, "[Audit]: User requested creation of tag");
      return originalCreateTag(name);
    };
    
    return services;
  }
};

// 3. Bootstrap Pluggable Framework safely with Pino integration and alerting hooks
export const taxonomy = initTaxonomy({
  config: {
    maxTags: 10,
    allowCreate: true
  },
  repositories: {
    tagRepository,
    categoryRepository,
    metadataRepository
  },
  plugins: [auditLogPlugin],
  logger: createLoggerAdapter(pinoLogger as any),
  pluginLoadBudgetMs: 150, // Proactive alert budget
  onBudgetExceeded: (pluginName, durationMs, budgetMs) => {
    // Route budget alert directly to external Slack or PagerDuty channels:
    // pagerduty.triggerAlert(`Plugin ${pluginName} took ${durationMs}ms`);
    pinoLogger.warn({ pluginName, durationMs, budgetMs }, "Plugin exceeded startup execution budget threshold!");
  },
  onTelemetryReport: (performanceMap, totalBootTimeMs) => {
    // Bridge with OpenTelemetry or custom datadog telemetry metrics dispatch:
    // datadog.gauge("taxonomy.bootstrap.duration_ms", totalBootTimeMs);
    pinoLogger.info({ performanceMap, totalBootTimeMs }, "Startup metrics dispatched standardly.");
  }
});
