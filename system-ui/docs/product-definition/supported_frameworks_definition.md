# Framework & Environment Support Strategy

This document defines the supported frameworks, runtimes, and build environments for the Pluggable UI System, distributed via `npm` and scaffolded via `npx @system/cli`.

---

## 1. Recommended Primary Framework

The primary framework for the system is **React (v18 and v19)**. 

The system officially targets and optimizes for the following two React meta-frameworks/build systems:
- **Next.js (App Router)**: The default for modern SaaS building and production deployment, utilizing React Server Components (RSC) and Client Components (using the `"use client"` directive).
- **Vite + React**: The standard for single-page applications, custom SaaS frontends, and client-side web apps.

### Configuration Standard
- **Language**: TypeScript (strict mode enabled by default).
- **Styling**: Tailwind CSS v4 (CSS-first engine with `@theme` block integration).
- **Format**: TSX files ejected directly into the consumer's codebase.

---

## 2. Secondary Support Strategy

- **Next.js (Pages Router)**: Supported via manual configuration adjustments or default fallback parameters in the CLI config. The CLI will inject components using standard ES modules but will default component directory paths to `components/` instead of `app/components/`.
- **Standalone React SPAs (Webpack/rspack/turbopack)**: Supported as long as the build system resolves React and Tailwind CSS v4 properly. The CLI configuration file `system-ui.json` allows custom paths for CSS and component targets.
- **No CSS Modules / Vanilla CSS Generation**: To keep developer velocity high and limit early code noise/maintenance, CSS Modules and Raw CSS files are excluded from initial support. Styling is strictly tied to Tailwind CSS utility classes.

---

## 3. Why This Choice? (DX, Ecosystem, Adoption)

1. **High-Velocity SaaS Builders**: Our target users are primary builders (solopreneurs, MVP teams, high-leverage engineers) who build products extremely fast. The React + Vite/Next.js stack represents over 80% of new SaaS launches in this segment.
2. **Tailwind CSS v4 Synergy**: Tailwind CSS v4 is a significant upgrade in terms of compile speed (Rust engine) and simplified configuration (CSS-only configurations via `@theme`). By aligning directly with Tailwind CSS v4, we give builders a modern, future-proof style system.
3. **Pluggable Scaffolding Ergonomics**: Because components are styled purely using inline Tailwind utility classes, the CLI only needs to inject a single `.tsx` file per component. This avoids the complexity of generating separate `.module.css` files, configuring CSS path aliases, and dealing with style sheet collision/import problems.
4. **Transition from Headless to Custom**: The primitives package `@system/primitives` contains the headless React hooks, while the concrete component is ejected as a TSX file. React's hook-based model is perfect for this architecture, as it cleanly separates behavioral primitives (npm package) from visual templates (local code).

---

## 4. Architectural Tradeoffs

| Architectural Decision | Advantages | Tradeoffs & Risks | Mitigation |
| :--- | :--- | :--- | :--- |
| **React Hard Dependency** | Unified primitive API (`@system/primitives` hooks); massive ecosystem compatibility. | Excludes Vue, Svelte, and Solid developers from adopting the library. | The underlying design tokens (`@system/tokens`) are framework-agnostic CSS variables, allowing developers on other frameworks to build custom components matching the style guide. |
| **Tailwind CSS v4 Inline Classes** | Single-file component injection; no extra CSS bundle orchestration; rapid visual tweaks. | Hard dependency on Tailwind v4 setup. Long, verbose class names in TSX templates. | Clear instructions for Tailwind v3 compatibility (e.g. generating a v3 theme configuration) and clean code formatting in component templates. |
| **Transitive Radix Dependencies** | Avoids re-inventing complex a11y primitives (e.g., focus traps, portals); high accessibility out-of-the-box. | Increases the host application's bundle size; lock-in to Radix-based patterns. | Leverage tree-shaking fully. Components like `Button` and `Input` are completely custom-built with standard React hooks to minimize bundle size. |

---

## 5. Future Expansion Plan

To maintain focus and avoid over-supporting too early, we define a three-phased roadmap:

```mermaid
graph TD
    Phase1["Phase 1 (Current): React 18/19 + Tailwind v4 in Next.js/Vite"]
    Phase2["Phase 2: Tailwind v3 compatibility presets + React Server Component (RSC) optimization"]
    Phase3["Phase 3: Framework-agnostic JSON-tokens compile + Vue & Svelte ports"]
    
    Phase1 --> Phase2
    Phase2 --> Phase3
```

1. **Phase 1 (Current)**: Focus purely on React (v18/19) using Tailwind CSS v4. Ensure CLI scaffolding is robust and handles dependency installation seamlessly.
2. **Phase 2 (Medium Term)**: Add a fallback adapter for Tailwind v3 configurations (generating a standard `tailwind.config.js` theme block block), and optimize components for Next.js React Server Components (RSC) by default.
3. **Phase 3 (Long Term)**: Decouple `@system/tokens` into a build-agnostic JSON token format (like style-dictionary) to export CSS/SCSS/Sass configs. Port primitives and components to Svelte and Vue.

---

## 6. Impact on CLI Design

Our framework support choices dictate the CLI implementation details as follows:

### Workspace / Environment Detection
During `npx @system/cli init`, the CLI:
1. Scans `package.json` for React dependencies (`react`, `react-dom`) and Tailwind versions (`tailwindcss` >= 4.0.0).
2. Looks for common framework config files:
   - Next.js: `next.config.js`, `next.config.mjs`
   - Vite: `vite.config.ts`, `vite.config.js`
3. Locates the stylesheet entrypoint by searching common files (`src/index.css`, `app/globals.css`, `styles/globals.css`) containing `@import "tailwindcss";`.

### Scaffolding Target Directories
Based on framework detection, the CLI defaults target directories to:
- **Next.js**: `components/ui` and `app/globals.css`.
- **Vite**: `src/components/ui` and `src/index.css`.

### Ejection and Dependency Injection
When a user runs `npx @system/cli add <component>`, the CLI:
1. Copies the template to the user-defined `components` path from `system-ui.json`.
2. Inspects imports of the copied component file to extract external packages (e.g. `@radix-ui/react-tabs`).
3. Appends any missing dependencies directly into the host's `package.json` dependencies block to ensure the build resolves correctly after the next package manager installation.
