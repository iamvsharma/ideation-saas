# Token-Driven Design Definition

This document outlines the token architecture, naming conventions, multi-theme runtime strategies, token distribution mechanisms, and CLI integrations for our pluggable design system.

---

## 🎨 Token Architecture

```mermaid
graph TD
    subgraph @system/tokens npm Package
        BaseTokens["Base Primitives (Tier 1: Scales & Raw values, e.g. HSL values)"]
        SemanticTokens["Semantic Tokens (Tier 2: Functional intents, e.g. --sys-color-brand-primary)"]
        BaseTokens --> SemanticTokens
    end

    subgraph Host Application (Tailwind v4 Setup)
        GlobalCSS["global.css (@theme block)"]
        GlobalCSS -->|Maps vars| TailwindUtilities["Tailwind Utilities (bg-brand-primary, rounded-brand-md)"]
    end

    SemanticTokens -->|Imported into| GlobalCSS
```

---

## 1. Token Structure (Three-Tier System)

To balance strict brand consistency with runtime custom themes, the design tokens are structured in a cascading three-tier system:

### Tier 1: Reference/Base Tokens (Primitives)
*   **Purpose**: Raw, context-free values that define the palette scale, font sizing, and spacing multipliers.
*   **Format**: Plain CSS variables.
*   **Examples**:
    *   `--sys-ref-color-blue-500: 221.2 83.2% 53.3%;` *(HSL without wrapper to support opacity modifiers)*
    *   `--sys-ref-space-4: 1rem;` *(16px on default browser grids)*

### Tier 2: Semantic Tokens (System/Intent)
*   **Purpose**: Semantic properties mapped to functional layout contexts (background surfaces, borders, interactive accents). Injected components read directly from this tier.
*   **Format**: Variables linked back to Tier 1 reference values.
*   **Examples**:
    *   `--sys-color-brand-primary: hsl(var(--sys-ref-color-blue-500));`
    *   `--sys-radius-button: var(--sys-radius-brand-md);`

### Tier 3: Component Tokens (Local overrides)
*   **Purpose**: Scoped variables defined locally inside a specific component wrapper, allowing a developer to fine-tune button layouts without altering global themes.
*   **Format**: Nested variables scoped within component CSS classes.
*   **Example**:
    *   `.sys-button-primary { --sys-button-bg: var(--sys-color-brand-primary); }`

---

## 2. Naming Conventions

All tokens use the standard kebab-case namespace pattern: 
`--sys-[tier]-[category]-[semantic-intent]-[modifier-state]`

*   **Prefix**: Always starts with `--sys-` to distinguish them from the consumer app’s local styles.
*   **Tier**: Uses `ref` only for base reference values (omitted for semantic intents).
*   **Category**: `color`, `space`, `radius`, `font`, `shadow`, `motion`.
*   **Semantic Intent / State**: `surface`, `border`, `text-main`, `brand-primary`, `hover`, `active`.

### Standard Palette Examples:
*   `--sys-color-surface-primary`: Main application viewport background.
*   `--sys-color-text-muted`: Neutral descriptive subheaders.
*   `--sys-radius-brand-md`: Corner radius for form controls.
*   `--sys-motion-ease-out`: Custom transition easing curve.

---

## 3. Theme Strategy (Tailwind v4 CSS-First config)

Tailwind CSS v4 introduces CSS-first configuration. Themes are defined directly inside the stylesheet and mapped to utility classes using standard `@theme` declarations.

### A. Raw Color Values for Opacity Modifiers
To support Tailwind's opacity overrides (e.g. `bg-brand-primary/20`), colors in the reference tier are stored as raw HSL numeric channels. The semantic tier applies the `hsl()` wrapper.

### B. Light, Dark, and Custom Runtime Themes (`global.css`)
```css
@import "tailwindcss";
@import "@system/tokens/theme.css";

:root {
  /* Baseline Light Theme Values */
  --sys-color-bg-surface: #ffffff;
  --sys-color-text-main: #0f172a;
  --sys-color-brand-primary: hsl(221.2 83.2% 53.3%);
}

@media (prefers-color-scheme: dark) {
  :root {
    /* System Dark Mode Overrides */
    --sys-color-bg-surface: #0f172a;
    --sys-color-text-main: #f8fafc;
    --sys-color-brand-primary: hsl(217.2 91.2% 59.8%);
  }
}

/* Custom Runtime Dynamic Themes */
.theme-cyberpunk {
  --sys-color-bg-surface: #120136;
  --sys-color-text-main: #00ffd2;
  --sys-color-brand-primary: #ff007f;
}

@theme {
  /* Register tokens directly to Tailwind utilities */
  --color-bg-surface: var(--sys-color-bg-surface);
  --color-text-main: var(--sys-color-text-main);
  --color-brand-primary: var(--sys-color-brand-primary);
  --radius-brand-md: var(--sys-radius-button);
}
```

---

## 4. Token Distribution Model

The `@system/tokens` package compiles tokens to multiple targets during the build process:

1.  **CSS Variable Sheet (`dist/theme.css`)**: Used by the Tailwind v4 compiler in standard stylesheets.
2.  **TypeScript Maps (`dist/index.ts` / `dist/index.js`)**: Object exports containing resolved token metadata. Essential for:
    *   Dynamic canvas environments, charts, WebGL, or SVG charts.
    *   Build-time tools and size analyzers.
    *   CLI validation rules.

---

## 5. Integration with CLI

*   **Scaffold Integration**: Running `npx @system-ui/cli init` detects the root CSS file and appends `@import "@system/tokens/theme.css";` along with the core `@theme` utility map.
*   **Component Composition**: Injected component templates use system Tailwind utility classes (like `bg-brand-primary`, `text-text-main`, `rounded-brand-md`) directly.
*   **Validation Linting**: The CLI command `npx @system-ui/cli check` parses the local stylesheet to ensure that required variables (like `--sys-color-brand-primary`) are not deleted or undeclared.
