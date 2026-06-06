# Design Token Usage & Refactoring Guide

This guide describes how to work with, extend, and override the design token architecture of the SaaS UI System. It details the step-by-step procedures for modifying tokens, adding new ones, configuring overrides for multi-tenant brands, and writing custom CSS variables in component templates.

---

## 1. Directory Structure

All design tokens are defined and compiled in the `@system/tokens` package:

*   **[`packages/tokens/src/theme.css`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/theme.css)**: The primary source stylesheet containing the CSS variable declarations grouped under Tier 1 (Reference), Tier 2 (Semantic), and Tier 3 (Component) namespaces.
*   **[`packages/tokens/src/index.ts`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/index.ts)**: Re-exports camelCase JavaScript variables matching the CSS custom property structure for TypeScript/JavaScript consumers (like programmatic style calculations or theme files).
*   **[`packages/tokens/package.json`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/package.json)**: Exports the compiled files and points `./theme.css` to `src/theme.css`.

---

## 2. Architectural Tiers Recap

To ensure consistency while allowing targeted customizations, variables are strictly organized into three tiers:

```
[Tier 1: Reference Tokens]  (Raw scales/primitives, e.g., --sys-ref-color-blue-600)
         │
         ▼
[Tier 2: Semantic Tokens]   (Visual intent aliases, e.g., --sys-sem-color-brand-primary)
         │
         ▼
[Tier 3: Component Tokens]  (Component overrides, e.g., --sys-cmp-button-primary-bg)
```

> [!IMPORTANT]
> Always map component styles to **Tier 3 (Component)** or **Tier 2 (Semantic)** tokens. Do not reference Tier 1 Reference tokens directly in component code.

---

## 3. How-To: Add or Modify a Design Token

Follow these steps when you need to introduce a new token or update an existing one:

### Step 3.1: Edit the CSS Variable Definition
Open [`packages/tokens/src/theme.css`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/theme.css) and place your token in the correct tier block:

```css
:root {
  /* Tier 1: Reference (Raw HSL components without hsl() wrapper) */
  --sys-ref-color-emerald-500: 142.1 70.6% 45.3%;

  /* Tier 2: Semantic (Uses the reference value wrapped in hsl()) */
  --sys-sem-color-brand-accent: hsl(var(--sys-ref-color-emerald-500));

  /* Tier 3: Component */
  --sys-cmp-button-accent-bg: var(--sys-sem-color-brand-accent);
}
```

### Step 3.2: Expose to Tailwind `@theme` (V4 Syntax)
In the same [`packages/tokens/src/theme.css`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/theme.css) file, find the `@theme` block and map the semantic variable to a Tailwind utility class name:

```css
@theme {
  --color-brand-accent: var(--sys-sem-color-brand-accent);
}
```
This automatically enables utility classes such as `bg-brand-accent`, `text-brand-accent`, and `border-brand-accent`.

### Step 3.3: Expose to JavaScript/TypeScript Exports
Open [`packages/tokens/src/index.ts`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/index.ts) and add a camelCase key representing the token so that bundlers and editor completions function correctly:

```typescript
export const colors = {
  // ...
  brandAccent: "var(--sys-sem-color-brand-accent)",
} as const;
```

### Step 3.4: Rebuild the Tokens Package
From the repository root folder, compile the changes using Node v22:
```bash
# Sourcing NVM and compiling
zsh -c "source ~/.zshrc && nvm use 22 && pnpm --filter @system/tokens build"
```

---

## 4. How-To: Override Design Tokens (Multi-Tenant & Themes)

Overriding tokens does not require changing the core package. You can inject overriding values directly in the client application's layout wrapper, global stylesheet, or tenant data attributes.

### 4.1. Custom Brand Theme Overrides
To override spacing, colors, or border radius for a specific tenant, target their root container or HTML tag:

```css
/* In the host app's global stylesheet */
[data-tenant="neon-future"] {
  /* Shift primary brand color to bright purple using raw HSL coordinates */
  --sys-ref-color-blue-600: 270 95% 60%;
  
  /* Make all controls rounded-full instead of boxy */
  --sys-sem-radius-control: var(--sys-ref-radius-full);
}
```

### 4.2. Configuring Dark Mode
Dark mode is implemented via `@media (prefers-color-scheme: dark)` or custom class toggles by swapping **Tier 2 (Semantic)** variables:

```css
@media (prefers-color-scheme: dark) {
  :root {
    /* Swap background and text tokens */
    --sys-sem-color-bg-primary: hsl(var(--sys-ref-color-slate-950));
    --sys-sem-color-text-primary: hsl(var(--sys-ref-color-slate-50));
    --sys-sem-color-border-primary: hsl(var(--sys-ref-color-slate-800));
    
    /* Swap component variables if specific elements need unique dark styles */
    --sys-cmp-input-bg: hsl(var(--sys-ref-color-slate-900));
  }
}
```

---

## 5. Usage in Component Implementation

To ensure components remain functional even if a host application fails to import the style theme, **always provide fallbacks** using standard CSS variable resolution syntax.

### 5.1. Class Style Bindings
Instead of using arbitrary Tailwind values directly, use the custom CSS variable utility classes with fallbacks:

```tsx
// Incorrect (rigid utility classes)
<button className="bg-blue-600 text-white rounded-lg" />

// Correct (dynamic design variables with semantic fallbacks)
<button className="bg-[var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))] text-[var(--sys-cmp-button-primary-text,var(--sys-sem-color-text-on-solid))] rounded-[var(--sys-cmp-button-radius,var(--sys-sem-radius-control))]" />
```

### 5.2. Native CSS Color Mixing (Opacity Ring Halos)
Tailwind's `/20` opacity modifier does not evaluate reliably on custom CSS variable bindings. Instead, use native CSS `color-mix` syntax to blend shadows or focus halos:

```tsx
// Focus outline with 20% opacity of the brand primary color
<div className="focus-visible:ring-[color-mix(in_srgb,var(--sys-cmp-button-primary-bg,var(--sys-sem-color-brand-primary))_20%,transparent)]" />
```

### 5.3. Spacing / Typography Usage
Utilize space variables on paddings, gaps, and margins to preserve vertical layout rhythm:

```tsx
<div className="p-[var(--sys-sem-space-gutter,1rem)] gap-[var(--sys-sem-space-item-gap,0.5rem)] font-[var(--sys-cmp-button-font-weight,var(--sys-sem-font-weight-semibold))]" />
```

---

## 6. Verifying Changes

Before committing changes, execute verification checks to ensure compile-time and runtime stability:

1.  **Run Monorepo Build**:
    ```bash
    zsh -c "source ~/.zshrc && nvm use 22 && pnpm build"
    ```
2.  **Verify via Storybook**:
    ```bash
    zsh -c "source ~/.zshrc && nvm use 22 && pnpm dev"
    ```
    Open your browser to `http://localhost:6006` and inspect components to ensure variables resolve correctly in both light and dark mode scenarios.
