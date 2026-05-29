import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || "",

  // Capture API traces & performance bottlenecks
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.2 : 1.0, // 20% transaction recording to optimize cost

  // Capture user interface state leading up to exceptions
  replaysSessionSampleRate: 0.05, // 5% baseline session tracking
  replaysOnErrorSampleRate: 1.0, // 100% full capture if an unhandled crash triggers

  // Release tracking markers
  release: process.env.NEXT_PUBLIC_APP_VERSION || "ideation-saas@1.0.0",

  // Filter out minor web socket dropouts or benign network aborts
  beforeSend(event, hint) {
    const error = hint.originalException as any;
    if (error && typeof error?.message === "string") {
      const msg = error.message.toLowerCase();
      if (
        msg.includes("network error") ||
        msg.includes("fetch is aborted") ||
        msg.includes("user aborted")
      ) {
        return null; // Skip non-critical noisy log drops
      }
    }
    return event;
  },
});
