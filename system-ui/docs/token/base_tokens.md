# Base Design Tokens Reference

This document serves as the guide for the **Base Tokens** (Tier 1: Global / Reference values) of the pluggable SaaS UI System. It details the file location, TS/JSON structure, categorization, naming conventions, and constraints.

---

## 1. Overview & Location

*   **Source File**: [`packages/tokens/src/base.ts`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/base.ts)
*   **Compiled Outputs**: `dist/index.js` (CJS), `dist/index.mjs` (ESM), `dist/index.d.ts` (TypeScript types)
*   **Export**: `baseTokens`

The base design tokens contain the raw, context-free constants of the design system. 

> [!CAUTION]
> **Base tokens must NEVER be used directly in component code.**
> Doing so bypasses the semantic mapping tier, breaking the ability to override themes, dark mode, and multi-tenant configurations.
> 
> *   **Incorrect**: `<button className="bg-blue-500" />` or `<div style={{ padding: baseTokens.spacing[4] }} />`
> *   **Correct**: `<button className="bg-[var(--sys-cmp-button-bg,var(--sys-sem-color-brand-primary))]" />`

---

## 2. Naming & Reference Formats

Base tokens are exposed in TypeScript as a structured, deep-frozen object utilizing standard dot-notation formatting.

| Category | Reference Format (TS) | Example Value |
| :--- | :--- | :--- |
| **Color** | `baseTokens.color.[palette].[shade]` | `baseTokens.color.blue[500]` (`#3b82f6`) |
| **Spacing** | `baseTokens.spacing[multiplier]` | `baseTokens.spacing[4]` (`1rem`) |
| **Font Family** | `baseTokens.typography.fontFamily.[alias]` | `baseTokens.typography.fontFamily.sans` |
| **Font Size** | `baseTokens.typography.fontSize.[alias]` | `baseTokens.typography.fontSize.base` (`1rem`) |
| **Font Weight** | `baseTokens.typography.fontWeight.[alias]` | `baseTokens.typography.fontWeight.semibold` (`600`) |
| **Line Height** | `baseTokens.typography.lineHeight.[alias]` | `baseTokens.typography.lineHeight.normal` (`1.5`) |
| **Radius** | `baseTokens.radius.[alias]` | `baseTokens.radius.md` (`0.375rem`) |
| **Shadow** | `baseTokens.shadow.[alias]` | `baseTokens.shadow.md` |
| **Motion Duration**| `baseTokens.motion.duration.[alias]` | `baseTokens.motion.duration.normal` (`200ms`) |
| **Motion Easing** | `baseTokens.motion.ease.[alias]` | `baseTokens.motion.ease.out` |

---

## 3. Token Structure & Categorized Values

Below is the complete reference schema of the base design tokens.

### 3.1. Colors (`baseTokens.color`)
We provide standard grayscale (`slate`) and four functional color scales (`blue` for primary, `green` for success, `red` for danger, `yellow` for warning).
Each scale contains shades from `50` to `950`.

```json
{
  "slate": {
    "50": "#f8f9fa", "100": "#f1f3f6", "200": "#e2e6ea", "300": "#d1d7de",
    "400": "#a0aab6", "500": "#717e8d", "600": "#525e6c", "700": "#3f4955",
    "800": "#282e37", "900": "#161a20", "950": "#0c0e12"
  },
  "blue": {
    "50": "#f0f3ff", "100": "#e0e5ff", "200": "#c7d0ff", "300": "#a8b4ff",
    "400": "#8593ff", "500": "#635bff", "600": "#4b44e0", "700": "#3830c2",
    "800": "#26208a", "900": "#17135c", "950": "#0b0930"
  }
}
```

### 3.2. Spacing (`baseTokens.spacing`)
Based on a 4px grid system. Spacing keys represent proportional multipliers mapping to `rem` values (where `1` = `0.25rem` = `4px`).

*   `0`: `"0px"`
*   `0.5`: `"0.125rem"` (2px)
*   `1`: `"0.25rem"` (4px)
*   `1.5`: `"0.375rem"` (6px)
*   `2`: `"0.5rem"` (8px)
*   `3`: `"0.75rem"` (12px)
*   `4`: `"1rem"` (16px)
*   `8`: `"2rem"` (32px)
*   `12`: `"3rem"` (48px)
*   `16`: `"4rem"` (64px)

### 3.3. Typography (`baseTokens.typography`)
Defines standard font families, size ramps, weights, and line heights:

*   **fontSize**:
    *   `xs`: `"0.75rem"` (12px)
    *   `sm`: `"0.875rem"` (14px)
    *   `base`: `"1rem"` (16px)
    *   `lg`: `"1.125rem"` (18px)
    *   `xl`: `"1.25rem"` (20px)
    *   `xxl`: `"1.5rem"` (24px)
    *   `xxxl`: `"1.875rem"` (30px)
*   **fontWeight**: `regular` (400), `medium` (500), `semibold` (600), `bold` (700)
*   **lineHeight**: `none` (1), `tight` (1.25), `normal` (1.5), `relaxed` (1.625)

### 3.4. Radius (`baseTokens.radius`)
Specifies rounded edges for cards, interactive controls, and avatars:

*   `none`: `"0px"`
*   `sm`: `"0.25rem"` (4px)
*   `md`: `"0.375rem"` (6px)
*   `lg`: `"0.5rem"` (8px)
*   `xl`: `"0.75rem"` (12px)
*   `full`: `"9999px"`

### 3.5. Shadows (`baseTokens.shadow`)
Defines standard elevation depths:

*   `sm`: `"0 1px 2px 0 rgba(0, 0, 0, 0.05)"`
*   `md`: `"0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"`
*   `lg`: `"0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"`
*   `inner`: `"inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)"`

### 3.6. Motion (`baseTokens.motion`)
Coordinates durations and transition curves for animations:

*   **duration**: `fast` (100ms), `normal` (200ms), `slow` (300ms)
*   **ease**:
    *   `out`: `"cubic-bezier(0.16, 1, 0.3, 1)"` (snappy entrance)
    *   `inOut`: `"cubic-bezier(0.4, 0, 0.2, 1)"` (smooth transition)

---

## 4. How to Modify or Extend Base Tokens

If you need to edit or add design tokens in the future:

### Step 4.1: Modify `base.ts`
Add the new token key and raw CSS value to the `baseTokens` object inside [`packages/tokens/src/base.ts`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/base.ts):

```typescript
export const baseTokens = {
  // ...
  color: {
    // ...
    purple: {
      500: "#a855f7",
    }
  }
} as const;
```

### Step 4.2: Map to Semantic and Component Levels (Optional)
If the new base value is intended to be used by components, define CSS variables referencing the base token in [`packages/tokens/src/theme.css`](file:///Users/vaibsha3/Documents/mvp-sass/ideation-saas/system-ui/packages/tokens/src/theme.css):

```css
:root {
  /* Step 4.2a: Add HSL coordinate to Tier 1 */
  --sys-ref-color-purple-500: 270 91.2% 64.7%;

  /* Step 4.2b: Create Tier 2 semantic variable */
  --sys-sem-color-brand-accent: hsl(var(--sys-ref-color-purple-500));
}
```

### Step 4.3: Rebuild the Monorepo
To compile the TypeScript declarations and CJS/ESM distribution files, run:
```bash
zsh -c "source ~/.zshrc && nvm use 22.14.0 && pnpm build"
```
This command compiles the `@system/tokens` package, updates the package typings inside `dist/`, and validates that downstream packages build correctly.
