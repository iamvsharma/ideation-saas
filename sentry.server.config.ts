import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || "",

  // Capture backend logic paths and database transaction boundaries
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.2 : 1.0,

  // Set release version tags to track which deployment builds throw cluster anomalies
  release: process.env.NEXT_PUBLIC_APP_VERSION || "ideation-saas@1.0.0",

  // Enable profiling monitoring for CPU intensive LLM output string parsers
  profilesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,

  debug: false,
});
