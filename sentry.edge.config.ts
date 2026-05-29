import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || "",

  // Optimized Edge tracing for high throughput serverless workers
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,

  release: process.env.NEXT_PUBLIC_APP_VERSION || "ideation-saas@1.0.0",
});
