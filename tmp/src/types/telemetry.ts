/**
 * Strictly typed Telemetry and Observability Events framework
 * mapping client behavioral usage patterns directly to PostHog and Sentry correlation layers.
 */

export type TelemetryEventName =
  | "idea_generated"
  | "idea_failed"
  | "deep_research_clicked"
  | "signup_completed"
  | "login_success"
  | "payment_started"
  | "ai_request_started"
  | "ai_request_success"
  | "ai_request_failed"
  | "user_signed_out";

export interface TelemetryEventProperties {
  idea_generated: {
    prompt: string;
    model?: string;
    latency_ms: number;
    tokens_used?: number;
  };
  idea_failed: {
    prompt: string;
    error_message: string;
    error_code?: string;
    latency_ms: number;
  };
  deep_research_clicked: {
    idea_id?: string;
    concept_title?: string;
  };
  signup_completed: {
    email: string;
    company?: string;
    plan: "free" | "pro" | "enterprise";
  };
  login_success: {
    email: string;
    method?: string;
  };
  payment_started: {
    tier: string;
    amount: number;
    currency: string;
  };
  ai_request_started: {
    prompt_length: number;
    provider: string;
  };
  ai_request_success: {
    latency_ms: number;
    status: number;
    tokens?: number;
  };
  ai_request_failed: {
    latency_ms: number;
    error_type: string;
    status: number;
  };
  user_signed_out: {
    user_id: string;
    method?: string;
  };
}
