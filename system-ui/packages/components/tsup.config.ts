import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/button.tsx",
    "src/dialog.tsx",
    "src/switch.tsx",
    "src/input.tsx",
    "src/dropdown.tsx",
    "src/tooltip.tsx",
    "src/tabs.tsx",
    "src/loading.tsx",
    "src/command-palette.tsx",
    "src/slash-command-input.tsx",
    "src/layout.tsx",
    "src/drawer.tsx"
  ],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  minify: true,
  sourcemap: true,
  splitting: true,
  external: ["react", "react-dom"],
});
