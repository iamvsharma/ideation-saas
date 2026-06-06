import { TaxonomyConfig, DEFAULT_TAXONOMY_CONFIG } from "./config/config";
import { TagRepository } from "./repository/tag.repository";
import { CategoryRepository } from "./repository/category.repository";
import { MetadataRepository } from "./repository/metadata.repository";
import { createTagService, TagService } from "./services/tag.service";
import { createCategoryService, CategoryService } from "./services/category.service";
import { createMetadataService, MetadataService } from "./services/metadata.service";

/**
 * Custom architectural error class for the Taxonomy system initialization.
 * Supports structured error boundaries and type-narrowed error catching.
 */
export class TaxonomyInitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TaxonomyInitError";
    // Maintain proper stack trace in V8 engines
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, TaxonomyInitError);
    }
    Object.setPrototypeOf(this, TaxonomyInitError.prototype);
  }
}

/**
 * Registry containing concrete database repository ports.
 * Must be injected by the consuming application at bootstrap.
 */
export interface TaxonomyRepositories {
  tagRepository: TagRepository;
  categoryRepository: CategoryRepository;
  metadataRepository: MetadataRepository;
}

/**
 * Initialized core services registry.
 */
export interface TaxonomyServices {
  tagService: TagService;
  categoryService: CategoryService;
  metadataService: MetadataService;
}

/**
 * Decoupled, environment-safe logger interface.
 * Prevents hardcoding console logs and allows piping telemetry to Datadog/Sentry.
 */
export interface TaxonomyLogger {
  warn: (message: string, ...args: unknown[]) => void;
  error: (message: string, ...args: unknown[]) => void;
  info?: (message: string, ...args: unknown[]) => void;
}

/**
 * Minimum structural requirements for a logger to be bridged.
 * Used for mapping dynamic external standard packages (e.g. Pino, Winston).
 */
export interface ExternalLoggerCompatible {
  warn: (message: string, ...args: unknown[]) => void;
  error: (message: string, ...args: unknown[]) => void;
  info?: (message: string, ...args: unknown[]) => void;
}

/**
 * Default fallback console-based logger implementation.
 */
const DEFAULT_LOGGER: TaxonomyLogger = {
  warn: (msg, ...args) => console.warn(msg, ...args),
  error: (msg, ...args) => console.error(msg, ...args),
  info: (msg, ...args) => console.info?.(msg, ...args)
};

/**
 * Factory function to create a compatible TaxonomyLogger adapter 
 * from any standard external logger (e.g., Pino, Winston).
 * Decouples the core taxonomy system from direct logging package dependencies.
 * If the logger supports `.child()`, it automatically tags all generated logs 
 * with the structural metadata context: `{ module: "taxonomy-system" }`.
 *
 * @param externalLogger - External logger instance mapping the basic log contract
 * @returns Fully compliant TaxonomyLogger instance
 */
export const createLoggerAdapter = (
  externalLogger: ExternalLoggerCompatible & { child?: (bindings: Record<string, unknown>) => unknown }
): TaxonomyLogger => {
  // Safe child logger binding extraction
  const boundLogger = typeof externalLogger.child === "function"
    ? (externalLogger.child({ module: "taxonomy-system" }) as ExternalLoggerCompatible)
    : externalLogger;

  return {
    warn: (msg, ...args) => boundLogger.warn(msg, ...args),
    error: (msg, ...args) => boundLogger.error(msg, ...args),
    info: boundLogger.info ? (msg, ...args) => boundLogger.info!(msg, ...args) : undefined
  };
};

/**
 * Highly extensible Plugin Specification Contract.
 * Allows other apps to decorate initialized services,
 * attach post-action analytics middlewares, or inject AI-taggers.
 */
export interface TaxonomyPlugin {
  /** The unique identifier of the plugin (used for diagnostics and tracking) */
  name: string;
  /** Executed during initialization to register event hooks or logging hooks */
  onInitialize?: (services: TaxonomyServices, config: Readonly<TaxonomyConfig>) => void;
  /** Allows intercepting and wrapping service functions (Decorator Pattern) */
  extendServices?: (services: TaxonomyServices, config: Readonly<TaxonomyConfig>) => TaxonomyServices;
}

/**
 * Input parameters contract for bootstrap routine.
 */
export interface InitTaxonomyParams {
  /** Partial user configuration parameters overrides */
  config?: Partial<TaxonomyConfig>;
  /** Concrete database adapters implementing abstract ports */
  repositories: TaxonomyRepositories;
  /** Ordered list of bootstrap lifecycle plugins */
  plugins?: TaxonomyPlugin[];
  /** Optional custom environment logger to intercept telemetry */
  logger?: TaxonomyLogger;
  /** Optional pluggable telemetry metrics reporter to bridge with Sentry or OpenTelemetry */
  onTelemetryReport?: (performance: Record<string, { durationMs: number }>, totalBootTimeMs: number) => void;
  /** Optional warning threshold in milliseconds. Warns if any plugin execution exceeds this duration. Defaults to 100ms. */
  pluginLoadBudgetMs?: number;
  /** Optional callback triggered immediately when any plugin exceeds its load budget. Perfect for PagerDuty/Slack routing. */
  onBudgetExceeded?: (pluginName: string, durationMs: number, budgetMs: number) => void;
}

/**
 * Initialized module schema.
 */
export interface InitializedTaxonomy {
  /** Injected, decorated service layers */
  services: TaxonomyServices;
  /** Frozen read-only merged configuration settings */
  config: Readonly<TaxonomyConfig>;
  /** Execution log showing loaded plugins, errors, and performance traces */
  diagnostics: {
    loadedPlugins: string[];
    errors: Array<{ pluginName: string; step: "onInitialize" | "extendServices"; message: string }>;
    performance: Record<string, { durationMs: number }>;
  };
}

/**
 * Pure helper to safely extract error message strings from caught unknown structures.
 */
const getErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Unknown initialization error";
};

/**
 * Pure configuration guard helper.
 * Validates range values on boot to prevent architectural erosion.
 */
const validateConfigRules = (config: Partial<TaxonomyConfig>): void => {
  if (config.maxTags !== undefined && (config.maxTags <= 0 || !Number.isInteger(config.maxTags))) {
    throw new TaxonomyInitError(`maxTags must be a positive integer. Received: ${config.maxTags}`);
  }
  if (config.maxCategoryDepth !== undefined && (config.maxCategoryDepth <= 0 || !Number.isInteger(config.maxCategoryDepth))) {
    throw new TaxonomyInitError(`maxCategoryDepth must be a positive integer. Received: ${config.maxCategoryDepth}`);
  }
};

/**
 * Pluggable Bootstrap Entry Point: initTaxonomy.
 * Initializes the entire framework decoupled from global states.
 * Connects concrete repositories to factory DI services, runs configuration validation,
 * applies extensible plugin pipelines, and isolates plugin execution failures gracefully.
 *
 * @param params - Configuration overrides, repositories, plugins, logger, and telemetry reporter
 * @returns Initialized services, read-only config, and initialization diagnostics
 */
export const initTaxonomy = ({
  config = {},
  repositories,
  plugins = [],
  logger = DEFAULT_LOGGER,
  onTelemetryReport,
  pluginLoadBudgetMs = 100,
  onBudgetExceeded
}: InitTaxonomyParams): InitializedTaxonomy => {
  const bootStartTime = performance.now();
  // 1. Validation Safeguard: Enforce configuration boundaries
  validateConfigRules(config);

  if (!repositories) {
    throw new TaxonomyInitError("Repositories parameter is required for module initialization.");
  }
  if (!repositories.tagRepository || !repositories.categoryRepository || !repositories.metadataRepository) {
    throw new TaxonomyInitError("Missing required repository adapters inside initialization parameters.");
  }

  // 2. Strict Immutability: Merge and freeze configuration options
  const mergedConfig: Readonly<TaxonomyConfig> = Object.freeze({
    ...DEFAULT_TAXONOMY_CONFIG,
    ...config
  });

  // 3. Core Service Instantiation (Dependency Injection)
  let services: TaxonomyServices = {
    tagService: createTagService(repositories.tagRepository, mergedConfig),
    categoryService: createCategoryService(repositories.categoryRepository, mergedConfig),
    metadataService: createMetadataService(repositories.metadataRepository, mergedConfig)
  };

  const loadedPlugins: string[] = [];
  const pluginErrors: InitializedTaxonomy["diagnostics"]["errors"] = [];
  const performanceMap: Record<string, { durationMs: number }> = {};
  const seenPluginNames = new Set<string>();

  // 4. Extensibility Pipeline execution with deep try-catch isolation guards
  for (const plugin of plugins) {
    if (!plugin.name) {
      logger.warn("[TaxonomyInitWarning]: Skipping anonymous plugin. Plugins must specify a unique 'name' attribute.");
      continue;
    }

    if (seenPluginNames.has(plugin.name)) {
      logger.warn(`[TaxonomyInitWarning]: Duplicate plugin name detected: '${plugin.name}'. Telemetry metrics for this plugin will overwrite prior runs.`);
    }
    seenPluginNames.add(plugin.name);

    let isPluginIntact = true;
    const startTime = performance.now();

    // A. Run plugin.onInitialize lifecycle hook safely
    if (plugin.onInitialize) {
      try {
        plugin.onInitialize(services, mergedConfig);
      } catch (err: unknown) {
        isPluginIntact = false;
        const errMsg = getErrorMessage(err);
        pluginErrors.push({
          pluginName: plugin.name,
          step: "onInitialize",
          message: errMsg
        });
        logger.error(`[TaxonomyPluginError]: Plugin '${plugin.name}' threw an error during onInitialize: ${errMsg}`, [err]);
      }
    }

    // B. Run plugin.extendServices pipeline decorator safely
    if (plugin.extendServices && isPluginIntact) {
      try {
        const decorated = plugin.extendServices(services, mergedConfig);
        
        // Runtime verification: Verify plugin did not erase required core service ports
        if (!decorated || !decorated.tagService || !decorated.categoryService || !decorated.metadataService) {
          throw new TaxonomyInitError("Plugin extendServices returned a malformed services registry missing required core ports.");
        }
        
        services = decorated;
      } catch (err: unknown) {
        const errMsg = getErrorMessage(err);
        pluginErrors.push({
          pluginName: plugin.name,
          step: "extendServices",
          message: errMsg
        });
        logger.error(`[TaxonomyPluginError]: Plugin '${plugin.name}' failed to extend services: ${errMsg}`, [err]);
      }
    }

    const endTime = performance.now();
    const durationMs = Number((endTime - startTime).toFixed(3));

    if (isPluginIntact) {
      loadedPlugins.push(plugin.name);
      performanceMap[plugin.name] = { durationMs };
      
      // Plugin Load Budget Trace Warning Safeguard
      if (durationMs > pluginLoadBudgetMs) {
        logger.warn(`[TaxonomyInitWarning]: Plugin '${plugin.name}' took ${durationMs}ms to load, exceeding the budget threshold of ${pluginLoadBudgetMs}ms. Consider optimizing this plugin to protect cold-start speeds.`);
        
        if (onBudgetExceeded) {
          try {
            onBudgetExceeded(plugin.name, durationMs, pluginLoadBudgetMs);
          } catch (err: unknown) {
            logger.warn(`[TaxonomyTelemetryWarning]: Failed to execute onBudgetExceeded callback callback: ${getErrorMessage(err)}`, [err]);
          }
        }
      }
    }
  }

  // 5. Post Structured Telemetry Startup Success log and Metrics dispatch
  const bootEndTime = performance.now();
  const totalBootTimeMs = Number((bootEndTime - bootStartTime).toFixed(3));

  if (onTelemetryReport) {
    try {
      onTelemetryReport(performanceMap, totalBootTimeMs);
    } catch (err: unknown) {
      logger.warn(`[TaxonomyTelemetryWarning]: Failed to execute telemetry metrics reporter callback: ${getErrorMessage(err)}`, [err]);
    }
  }

  logger.info?.(`[TaxonomyInitSuccess]: System bootstrapped successfully in ${totalBootTimeMs}ms. Loaded plugins: [${loadedPlugins.join(", ")}].`, [
    {
      performance: performanceMap,
      errorsCount: pluginErrors.length
    }
  ]);

  return {
    services,
    config: mergedConfig,
    diagnostics: {
      loadedPlugins,
      errors: pluginErrors,
      performance: performanceMap
    }
  };
};

/* ============================================================================
 * EXTREMELY CLEAN INITIALIZATION DEMO
 * ============================================================================
 * 
 * import { initTaxonomy, TaxonomyPlugin, createLoggerAdapter } from "@taxonomy/init";
 * import { InMemoryTagRepository, InMemoryCategoryRepository, InMemoryMetadataRepository } from "@taxonomy/repository/in-memory.repository";
 * import pino from "pino";
 * 
 * // 1. Instantiate Concrete Adapters
 * const tagRepository = new InMemoryTagRepository();
 * const categoryRepository = new InMemoryCategoryRepository();
 * const metadataRepository = new InMemoryMetadataRepository();
 * const pinoLogger = pino();
 * 
 * // 2. Optional Plugin (Auditing Middleware Decorator example)
 * const auditLogPlugin: TaxonomyPlugin = {
 *   name: "AuditLogger",
 *   onInitialize: (services) => {
 *     pinoLogger.info("Taxonomy Core Initialized successfully.");
 *   },
 *   extendServices: (services) => {
 *     const originalCreateTag = services.tagService.createTag;
 *     
 *     // Wrap standard createTag with dynamic auditing console logger
 *     services.tagService.createTag = async (name) => {
 *       pinoLogger.info({ tagName: name }, "[Audit]: User requested creation of tag");
 *       return originalCreateTag(name);
 *     };
 *     
 *     return services;
 *   }
 * };
 * 
 * // 3. Bootstrap Pluggable Framework safely with Pino integration and alerting hooks
 * const taxonomy = initTaxonomy({
 *   config: {
 *     maxTags: 10,
 *     allowCreate: true
 *   },
 *   repositories: {
 *     tagRepository,
 *     categoryRepository,
 *     metadataRepository
 *   },
 *   plugins: [auditLogPlugin],
 *   logger: createLoggerAdapter(pinoLogger),
 *   pluginLoadBudgetMs: 150, // Proactive alert budget
 *   onBudgetExceeded: (pluginName, durationMs, budgetMs) => {
 *     // Route budget alert directly to external Slack or PagerDuty channels:
 *     // pagerduty.triggerAlert(`Plugin ${pluginName} took ${durationMs}ms`);
 *     pinoLogger.warn({ pluginName, durationMs, budgetMs }, "Plugin exceeded startup execution budget threshold!");
 *   },
 *   onTelemetryReport: (performanceMap, totalBootTimeMs) => {
 *     // Bridge with OpenTelemetry or custom datadog telemetry metrics dispatch:
 *     // datadog.gauge("taxonomy.bootstrap.duration_ms", totalBootTimeMs);
 *     pinoLogger.info({ performanceMap, totalBootTimeMs }, "Startup metrics dispatched standardly.");
 *   }
 * });
 * 
 * // 4. Execute orchestrations safely
 * taxonomy.services.tagService.createTag("AI");
 * ============================================================================
 */
