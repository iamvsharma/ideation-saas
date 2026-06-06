import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IdeationSaaS - Startup Idea Validation Platform",
    short_name: "IdeationSaaS",
    description: "Validate your startup ideas in minutes with Waitlists, Surveys, and AI-driven conversion analysis.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111111",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
