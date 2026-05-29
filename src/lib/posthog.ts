import posthog from "posthog-js";

export const initPostHogClient = () => {
  if (typeof window !== "undefined") {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY || "";
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

    if (key && !posthog.__loaded) {
      posthog.init(key, {
        api_host: host,
        // Automatically captures user interface activity alongside page load interactions
        capture_pageview: false, // Handled explicitly via router providers if needed, or base views
        capture_pageleave: true,
        // High fidelity session recording optimized for UX debugging
        session_recording: {
          maskAllInputs: true, // Protect private customer vectors
          maskTextSelector: "[data-private='true']",
        },
        loaded: (ph) => {
          if (process.env.NODE_ENV === "development") ph.debug();
        },
        persistence: "localStorage+cookie",
      });
    }
  }
};
