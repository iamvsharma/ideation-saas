# Design Token Distribution Specification (Library Distribution)

This specification defines how design tokens are compiled and distributed from `@system/tokens` to various consumers. It details our multi-format distribution system (JSON, TypeScript, and CSS variables) and explains how they integrate with client applications and styling systems.

---

## 1. Distribution Strategy Overview

To support a pluggable, multi-tenant SaaS architecture, tokens are compiled from a single TypeScript source (`base.ts`) into three distinct distribution formats, each optimized for different integration environments:

```mermaid
graph TD
    Source["TypeScript Source <br> (src/base.ts)"]
    Pipeline["Transformation Pipeline <br> (build-tokens.ts)"]
    
    JSON["1. Raw JSON <br> (dist/tokens.json)"]
    TS["2. TypeScript Types <br> (dist/index.d.ts / index.js)"]
    CSS["3. CSS Variables <br> (dist/theme.css)"]
    
    Source --> Pipeline
    Pipeline --> JSON
    Pipeline --> TS
    Pipeline --> CSS
    
    JSON --> Tooling["APIs, Mobile SDKs (Swift/Kotlin), Style Dictionary"]
    TS --> Autocomplete["Developer IDE Autocomplete, Programmatic CSS-in-JS"]
    CSS --> Browser["Runtime Browser Engine, Light/Dark Modes, Brand Overrides"]
```

---

## 2. Example Output Formats

### 2.1. JSON Output (`@system/tokens/tokens.json`)
A pure, resolved JSON representation of raw reference values. Useful for design-tool importers, cross-platform builders (iOS/Android), and external auditing APIs.

```json
{
  "color": {
    "blue": {
      "500": "#635bff",
      "600": "#4b44e0"
    }
  },
  "spacing": {
    "1": "0.25rem",
    "2": "0.5rem",
    "4": "1rem"
  },
  "radius": {
    "md": "0.375rem"
  }
}
```

### 2.2. TypeScript Exports (`@system/tokens`)
JavaScript objects mapping system tokens to their corresponding CSS custom properties, paired with auto-generated TypeScript declarations (`.d.ts`) to provide autocomplete inside IDEs.

```typescript
// Dist output code inside index.js / index.mjs
export const colors = {
  brandPrimary: "var(--sys-sem-color-brand-primary)",
  brandPrimaryHover: "var(--sys-sem-color-brand-primary-hover)",
  bgPrimary: "var(--sys-sem-color-bg-primary)",
  textPrimary: "var(--sys-sem-color-text-primary)"
} as const;

export const spacing = {
  space1: "var(--sys-ref-space-1)",
  space2: "var(--sys-ref-space-2)",
  gutter: "var(--sys-sem-space-gutter)"
} as const;

export const radius = {
  md: "var(--sys-sem-radius-control)",
  lg: "var(--sys-sem-radius-surface)"
} as const;
```

### 2.3. CSS Variables File (`@system/tokens/theme.css`)
Our **primary runtime layer**. The raw stylesheet containing the three token tiers.

```css
:root {
  /* Tier 1: Reference (Base values in space-separated HSL channels) */
  --sys-ref-color-blue-600: 243 72% 57%;
  --sys-ref-space-4: 1rem;
  --sys-ref-radius-md: 0.375rem;

  /* Tier 2: Semantic (Visual intents) */
  --sys-sem-color-brand-primary: hsl(var(--sys-ref-color-blue-600));
  --sys-sem-space-gutter: var(--sys-ref-space-4);
  --sys-sem-radius-control: var(--sys-ref-radius-md);

  /* Tier 3: Component (Scoped custom property overrides) */
  --sys-cmp-button-primary-bg: var(--sys-sem-color-brand-primary);
}
```

---

## 3. How Formats are Consumed in Apps

### 3.1. CSS Variables (The Core Runtime)
The host application imports the stylesheet once at its root entry point (e.g. `main.tsx` or `_app.tsx`). The variables are parsed by the browser and made globally available:

```tsx
import "@system/tokens/theme.css";
```

#### Why it's the Primary Layer
Because CSS variables evaluate *dynamically in the browser*, they support:
- **Instant Mode Swaps**: Flipping to Dark Mode simply overrides the values under a `.dark` class or `[data-theme="dark"]` attribute.
- **Dynamic Theming / Branding**: A sub-app or multi-tenant customer can override the values locally at runtime without recompiling JavaScript packages.

### 3.2. TypeScript / IDE Autocomplete
Developers import the Javascript objects to ensure type safety and autocompletion when writing custom components, CSS-in-JS configurations, or inline element styles:

```tsx
import { colors, spacing } from "@system/tokens";

export function CustomCard() {
  return (
    <div 
      style={{ 
        backgroundColor: colors.bgPrimary, 
        padding: spacing.gutter,
        borderColor: colors.borderPrimary 
      }} 
      className="border rounded-lg"
    >
      <h3 style={{ color: colors.brandPrimary }}>Workspace Title</h3>
    </div>
  );
}
```

### 3.3. JSON (Cross-Platform / API Integrations)
Cross-platform environments (like React Native, Swift iOS, or Android Kotlin) parse the JSON file to generate static configurations:

```json
// React Native style conversion example
import tokens from '@system/tokens/tokens.json';

const styles = StyleSheet.create({
  button: {
    backgroundColor: tokens.color.blue["600"],
    padding: parseFloat(tokens.spacing["4"]) * 16, // converts rem to pixels
    borderRadius: parseFloat(tokens.radius.md) * 16,
  }
});
```

---

## 4. Integration with Tailwind CSS

Tailwind consumes the tokens package dynamically to expose them as standard utility classes (e.g., `bg-brand-primary`, `p-gutter`, `rounded-control`):

### 4.1. Tailwind v4 (CSS-First Theme Config)
In Tailwind v4, we map the semantic variables directly within the CSS `@theme` block inside the application's global stylesheet:

```css
@import "@system/tokens/theme.css";

@theme {
  --color-brand-primary: var(--sys-sem-color-brand-primary);
  --color-brand-primary-hover: var(--sys-sem-color-brand-primary-hover);
  --color-bg-primary: var(--sys-sem-color-bg-primary);
  
  --spacing-gutter: var(--sys-sem-space-gutter);
  --radius-control: var(--sys-sem-radius-control);
}
```

### 4.2. Tailwind v3 (`tailwind.config.js` Mappings)
For older setups, the configuration imports the TypeScript package exports to configure theme extension nodes:

```javascript
const { colors, spacing, radius } = require("@system/tokens");

module.exports = {
  theme: {
    extend: {
      colors: {
        "brand-primary": colors.brandPrimary,
        "brand-primary-hover": colors.brandPrimaryHover,
        "bg-primary": colors.bgPrimary,
      },
      spacing: {
        gutter: spacing.gutter,
      },
      borderRadius: {
        control: radius.md,
      }
    }
  }
};
```

---

## 5. Overrides & Customization Strategies

### 5.1. Multi-Tenant Override (Runtime)
To customize the visual brand for specific sub-applications or tenants, inject class-scoped variable overrides into the page layout container. The browser automatically re-evaluates the component variables:

```css
/* Custom theme for a tenant (e.g. Neon Emerald theme) */
.tenant-neon-green {
  /* Override the reference blue brand scale with Emerald values */
  --sys-ref-color-blue-600: 142 70% 45%; 
  --sys-ref-color-blue-700: 142 76% 36%;
  
  /* Make elements more playful/rounded */
  --sys-sem-radius-control: 9999px;
}
```

Usage in host DOM layout:
```html
<div class="tenant-neon-green">
  <!-- All system components inside this tree automatically morph styles -->
  <button class="bg-[var(--sys-cmp-button-primary-bg)] rounded-[var(--sys-cmp-button-radius)]">
    Submit Request
  </button>
</div>
```

### 5.2. Component-Level Overrides (Developer Layout Specifics)
If a developer needs a specific button or input to override the global tokens for a one-off visual style, they declare scoped style parameters directly on the element or parent class:

```css
.hero-signup-form {
  /* Scope the button background only within this form block */
  --sys-cmp-button-primary-bg: hsl(280 85% 55%);
}
```
```html
<form class="hero-signup-form">
  <button class="bg-[var(--sys-cmp-button-primary-bg)]">
    Get Started Free
  </button>
</form>
```
