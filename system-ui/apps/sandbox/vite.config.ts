import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@system/tokens": path.resolve(__dirname, "../../packages/tokens/src"),
      "@system/primitives": path.resolve(__dirname, "../../packages/primitives/src"),
      "@system/components": path.resolve(__dirname, "../../packages/components/src"),
      "@system/patterns": path.resolve(__dirname, "../../packages/patterns/src"),
    },
  },
});
