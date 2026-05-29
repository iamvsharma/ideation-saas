import * as Sentry from "@sentry/nextjs";
import posthog from "posthog-js";
import { TelemetryEventName, TelemetryEventProperties } from "@/types/telemetry";

// Sliding memory deduplication array tracking error signature buffers
const errorSignaturePool = new Set<string>();

const clearSignaturePoolCache = (sig: string) => {
  setTimeout(() => {
    errorSignaturePool.delete(sig);
  }, 10000); // 10 second noise suppression window
};

/**
 * Identifies a workspace user symmetrically across Sentry and PostHog
 * using a single, unified ID parameter to secure end-to-end tracing correlations.
 */
export const identifyTelemetryUser = (
  userId: string,
  traits?: { email?: string; plan?: "free" | "pro" | "enterprise"; company?: string }
) => {
  if (!userId) return;

  // 1. PostHog Client Identity
  if (typeof window !== "undefined" && posthog.__loaded) {
    posthog.identify(userId, traits);
  }

  // 2. Sentry Cross-Environment Scope Identity
  Sentry.setUser({
    id: userId,
    email: traits?.email,
    subscription_plan: traits?.plan,
    workspace_company: traits?.company,
  });
};

/**
 * Dispatch strictly typed transactional metrics to your dashboard funnels.
 */
export const trackTelemetryEvent = <T extends TelemetryEventName>(
  eventName: T,
  properties: TelemetryEventProperties[T]
) => {
  if (typeof window !== "undefined" && posthog.__loaded) {
    posthog.capture(eventName, properties as any);
  } else {
    // Server-side fallback trace parameters
    console.log(`[Telemetry Event Emitted]: ${eventName}`, properties);
  }
};

/**
 * Captures stacktraces and context parameters securely into Sentry
 * incorporating strict sliding deduplication throttles to safeguard budget caps.
 */
export const trackTelemetryError = (
  error: unknown,
  context?: {
    userId?: string;
    action?: string;
    tags?: Record<string, string>;
    extra?: Record<string, any>;
  }
) => {
  const errorMessage = error instanceof Error ? error.message : String(error);

  // Filter duplicate storm triggers
  const signature = `${errorMessage}::${context?.action || "default"}`;
  if (errorSignaturePool.has(signature)) {
    return; // Block rapid redundant payloads
  }
  errorSignaturePool.add(signature);
  clearSignaturePoolCache(signature);

  // Dispatch context trace to Sentry clusters
  Sentry.withScope((scope) => {
    if (context?.userId) scope.setUser({ id: context.userId });
    if (context?.tags) scope.setTags(context.tags);
    if (context?.extra) scope.setExtras(context.extra);
    if (context?.action) scope.setTag("action_origin", context.action);

    if (error instanceof Error) {
      Sentry.captureException(error);
    } else {
      Sentry.captureMessage(errorMessage, "error");
    }
  });

  // Automatically trace structural AI failures back to Product funnels
  if (context?.action === "ai_pipeline") {
    trackTelemetryEvent("idea_failed", {
      prompt: String(context?.extra?.prompt || "sanitized_prompt"),
      error_message: errorMessage,
      latency_ms: Number(context?.extra?.latency_ms || 0),
    });
  }
};
