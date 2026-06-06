import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/use-keyboard-shortcut.ts",
    "src/use-focus-manager.ts",
    "src/use-button.ts",
    "src/use-input.ts",
    "src/use-dropdown.ts",
    "src/use-tooltip.ts"
  ],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  minify: true,
  sourcemap: true,
  splitting: false,
  external: ["react", "react-dom"],
  tsconfig: "tsconfig.build.json",
});
