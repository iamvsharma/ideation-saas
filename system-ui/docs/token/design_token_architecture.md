# Design Token Architecture Specification

This document defines the complete design token architecture for our pluggable, multi-tenant SaaS UI system. It establishes a multi-tiered token system designed for total themability, compile-time performance, and seamless Tailwind CSS integration.

---

## 1. Token Hierarchy Tiers

To achieve flexibility while maintaining absolute consistency, the design token system is structured into three tiers.

```mermaid
graph TD
    T1["Tier 1: Reference Tokens (Global Base) <br> Raw values, scales, and scales independently of application context."]
    T2["Tier 2: Semantic Tokens (System Alias) <br> Abstract values representing intent (e.g., brand, background, warning)."]
    T3["Tier 3: Component Tokens (Scoped Override) <br> Component-specific variables mapping semantic tokens to UI controls."]
    
    T1 --> T2
    T2 --> T3
```

### Tier 1: Reference Tokens (Global / Base)
*   **Definition**: Raw values, primitive color scales, spacing scales, and static assets. They are context-agnostic.
*   **Rule**: Component styles **MUST NOT** reference Tier 1 tokens directly.
*   *Example*: `--sys-ref-color-blue-500: 217.2 91.2% 59.8%;`

### Tier 2: Semantic Tokens (System / Alias)
*   **Definition**: Values mapped to meaning or visual intent (e.g. interactive states, text roles, borders). They automatically update in response to theme contexts (like Light/Dark modes).
*   **Rule**: Preferred for general layout structures and layout compositions in the host app.
*   *Example*: `--sys-sem-color-brand-primary: hsl(var(--sys-ref-color-blue-600));`

### Tier 3: Component Tokens (Scoped Override)
*   **Definition**: Component-specific overrides mapping semantic variables to properties of a singular UI element.
*   **Rule**: Primitives and components **MUST** resolve their properties to these variables first to allow app-level overrides without altering global values.
*   *Example*: `--sys-cmp-button-primary-bg: var(--sys-sem-color-brand-primary);`

---

## 2. Naming Conventions & Syntax

Tokens must follow a strict, lowercase kebab-case structure to ensure auto-completion in IDEs and clarity in configuration files:

$$\text{--sys-}[\text{tier}]-[\text{category}]-[\text{semantic-intent}]-[\text{variant}]-[\text{state}]$$

| Segment | Allowed Values | Description |
| :--- | :--- | :--- |
| `sys` | `sys` | Global namespace prefix for the design system. |
| `tier` | `ref` \| `sem` \| `cmp` | The architectural layer of the token. |
| `category` | `color` \| `space` \| `font` \| `radius` \| `shadow` \| `motion` | The CSS utility classification. |
| `semantic-intent` | e.g. `brand`, `success`, `button-primary`, `input` | The functional domain of the value. |
| `variant` | e.g. `primary`, `muted`, `bg`, `border`, `sm`, `500` | Specific flavor or design scale. |
| `state` | `hover` \| `active` \| `focus` \| `disabled` | Interactive UI states. |

---

## 3. Token Categories & Specifications

### 3.1. Colors
To support opacity multipliers in Tailwind and smooth transitions, colors are stored as raw HSL coordinates (space-separated, without the `hsl()` wrapper) at the Reference level, then wrapped in HSL at Semantic/Component levels.

```css
:root {
  /* Tier 1: Reference Scales (raw HSL channels) */
  --sys-ref-color-blue-600: 221.2 83.2% 53.3%;
  --sys-ref-color-blue-700: 224.3 76.3% 48%;
  --sys-ref-color-slate-100: 212.7 26.8% 83.9%;
  --sys-ref-color-slate-900: 222.2 47.4% 11.2%;

  /* Tier 2: Semantic Colors */
  --sys-sem-color-brand-primary: hsl(var(--sys-ref-color-blue-600));
  --sys-sem-color-brand-primary-hover: hsl(var(--sys-ref-color-blue-700));
  --sys-sem-color-bg-primary: hsl(0 0% 100%);
  --sys-sem-color-text-primary: hsl(var(--sys-ref-color-slate-900));
  --sys-sem-color-text-on-solid: hsl(0 0% 100%); /* Constant light text for accessible contrast on solid backgrounds */
  --sys-sem-color-border-muted: hsl(var(--sys-ref-color-slate-100));

  /* Tier 3: Component Colors */
  --sys-cmp-button-primary-bg: var(--sys-sem-color-brand-primary);
  --sys-cmp-button-primary-bg-hover: var(--sys-sem-color-brand-primary-hover);
  --sys-cmp-button-primary-text: var(--sys-sem-color-text-on-solid);
}
```

### 3.2. Spacing
Based on a strict **4px/8px incremental grid**. This enforces horizontal and vertical alignment rhythm across dashboards.

```css
:root {
  /* Tier 1: Reference Spacers */
  --sys-ref-space-1: 0.25rem;   /* 4px */
  --sys-ref-space-2: 0.5rem;    /* 8px */
  --sys-ref-space-3: 0.75rem;   /* 12px */
  --sys-ref-space-4: 1rem;      /* 16px */
  --sys-ref-space-6: 1.5rem;    /* 24px */
  --sys-ref-space-8: 2rem;      /* 32px */

  /* Tier 2: Semantic Layout Spacing */
  --sys-sem-space-gutter: var(--sys-ref-space-4);
  --sys-sem-space-panel: var(--sys-ref-space-6);
  --sys-sem-space-item-gap: var(--sys-ref-space-2);
}
```

### 3.3. Typography
Consists of matching Font Families, Font Sizes, Font Weights, and Line Heights. 

> [!TIP]
> Always pair line heights and font sizes to ensure accessible vertical rhythm and prevent text clipping on zoom.

```css
:root {
  /* Tier 1: Reference Typography */
  --sys-ref-font-family-sans: "Inter", system-ui, -apple-system, sans-serif;
  --sys-ref-font-size-sm: 0.875rem;
  --sys-ref-font-size-base: 1rem;
  --sys-ref-font-weight-regular: 400;
  --sys-ref-font-weight-semibold: 600;
  --sys-ref-font-lineheight-tight: 1.25;
  --sys-ref-font-lineheight-normal: 1.5;

  /* Tier 2: Semantic Typography */
  --sys-sem-font-body: var(--sys-ref-font-family-sans);
  --sys-sem-font-size-body: var(--sys-ref-font-size-sm);
  --sys-sem-font-weight-body: var(--sys-ref-font-weight-regular);
  --sys-sem-font-lineheight-body: var(--sys-ref-font-lineheight-normal);

  /* Tier 3: Component Typography */
  --sys-cmp-button-font-size: var(--sys-sem-font-size-body);
  --sys-cmp-button-font-weight: var(--sys-ref-font-weight-semibold);
}
```

### 3.4. Corner Radius
Radius scales describe rounded boundaries. SaaS setups can transition from a boxy layout (e.g. dashboard widgets) to smooth circular curves by overriding these tokens.

```css
:root {
  /* Tier 1: Reference Radii */
  --sys-ref-radius-none: 0px;
  --sys-ref-radius-sm: 0.25rem;  /* 4px */
  --sys-ref-radius-md: 0.375rem; /* 6px */
  --sys-ref-radius-lg: 0.5rem;   /* 8px */
  --sys-ref-radius-xl: 0.75rem;  /* 12px */

  /* Tier 2: Semantic Radii */
  --sys-sem-radius-control: var(--sys-ref-radius-md);
  --sys-sem-radius-surface: var(--sys-ref-radius-xl);

  /* Tier 3: Component Radii */
  --sys-cmp-button-radius: var(--sys-sem-radius-control);
  --sys-cmp-input-radius: var(--sys-sem-radius-control);
  --sys-cmp-card-radius: var(--sys-sem-radius-surface);
}
```

### 3.5. Shadows (Elevation System)
Enforces a clean layering structure using multiple shadow depths to create depth and focus.

```css
:root {
  /* Tier 1: Reference Elevation Levels */
  --sys-ref-shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --sys-ref-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04);
  --sys-ref-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

  /* Tier 2: Semantic Elevation */
  --sys-sem-shadow-flyout: var(--sys-ref-shadow-lg);
  --sys-sem-shadow-card: var(--sys-ref-shadow-md);

  /* Tier 3: Component Elevation */
  --sys-cmp-dropdown-menu-shadow: var(--sys-sem-shadow-flyout);
}
```

### 3.6. Motion
Standardizes timing values and cubic-bezier interpolation curves for high-quality transitions, alongside portable keyframes and entrance/exit utility definitions.

```css
:root {
  /* Tier 1: Reference Timing & Curves */
  --sys-ref-motion-duration-fast: 100ms;
  --sys-ref-motion-duration-normal: 200ms;
  --sys-ref-motion-duration-slow: 300ms;
  --sys-ref-motion-ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --sys-ref-motion-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

  /* Tier 2: Semantic Transitions */
  --sys-sem-motion-duration-interaction: var(--sys-ref-motion-duration-fast);
  --sys-sem-motion-duration-normal: var(--sys-ref-motion-duration-normal);
  --sys-sem-motion-duration-slow: var(--sys-ref-motion-duration-slow);
  --sys-sem-motion-ease-interaction: var(--sys-ref-motion-ease-out);
  --sys-sem-motion-ease-in-out: var(--sys-ref-motion-ease-in-out);

  /* Tier 3: Component Transitions */
  --sys-cmp-button-transition: all var(--sys-sem-motion-duration-interaction) var(--sys-sem-motion-ease-interaction);
}
```

#### Shared Keyframes & Entrance/Exit Utilities
The tokens package bundles system-level `@keyframes` and `@utility` helpers for unified animation support:
- Keyframes: `fade-in`, `fade-out`, `slide-in`, `slide-out`, `enter`, `exit`
- Utility Classes: `animate-in`, `animate-out`, `fade-in-0`, `fade-out-0`, `zoom-in-95`, `zoom-out-95`, and axis-specific slides (e.g. `slide-in-from-top-2`)


---

## 4. Rules for Component Implementation

When building components within this design system:

1.  **Strict Variable Resolution**: Component stylesheets must exclusively use Tier 3 Component variables or Tier 2 Semantic variables. Direct CSS literals (e.g. `bg-[#1349a2]`) are forbidden.
2.  **Explicit Target Fallbacks**: Provide native fallbacks in standard CSS variable statements for isolation:
    ```css
    .ui-button {
      background-color: var(--sys-cmp-button-primary-bg, var(--sys-sem-color-brand-primary));
      border-radius: var(--sys-cmp-button-radius, var(--sys-sem-radius-control));
    }
    ```
3.  **Color Space Declarations**: Gradients or color-mixing operations must explicitly designate the color space (`in oklch` or `in oklab` as per modern CSS standards):
    ```css
    background: linear-gradient(to bottom, var(--sys-cmp-button-primary-bg), color-mix(in oklch, var(--sys-cmp-button-primary-bg) 90%, black));
    ```

---

## 5. Tailwind CSS Configuration Mappings

To expose these custom properties to Tailwind utility classes, map them in the Tailwind config structure:

### Tailwind v3 / Config file mappings
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--sys-sem-color-brand-primary)',
          'primary-hover': 'var(--sys-sem-color-brand-primary-hover)',
        },
        bg: {
          primary: 'var(--sys-sem-color-bg-primary)',
        }
      },
      spacing: {
        gutter: 'var(--sys-sem-space-gutter)',
        panel: 'var(--sys-sem-space-panel)',
      },
      borderRadius: {
        control: 'var(--sys-sem-radius-control)',
        surface: 'var(--sys-sem-radius-surface)',
      },
      transitionDuration: {
        interaction: 'var(--sys-sem-motion-duration-interaction)',
      },
      transitionTimingFunction: {
        interaction: 'var(--sys-sem-motion-ease-interaction)',
      }
    },
  },
}
```

### Tailwind v4 CSS-First theme mapping
```css
@theme {
  --color-brand-primary: var(--sys-sem-color-brand-primary);
  --color-brand-primary-hover: var(--sys-sem-color-brand-primary-hover);
  --color-bg-primary: var(--sys-sem-color-bg-primary);
  --color-text-on-solid: var(--sys-sem-color-text-on-solid);

  --spacing-gutter: var(--sys-sem-space-gutter);
  --spacing-panel: var(--sys-sem-space-panel);

  --radius-control: var(--sys-sem-radius-control);
  --radius-surface: var(--sys-sem-radius-surface);

  /* Animation presets */
  --animate-fade-in: fade-in var(--sys-sem-motion-duration-normal) var(--sys-sem-motion-ease-interaction);
  --animate-fade-out: fade-out var(--sys-sem-motion-duration-interaction) var(--sys-sem-motion-ease-interaction);
  --animate-slide-in: slide-in var(--sys-sem-motion-duration-slow) var(--sys-sem-motion-ease-interaction);
  --animate-slide-out: slide-out var(--sys-sem-motion-duration-slow) var(--sys-sem-motion-ease-interaction);

  /* Transition presets & parameters */
  --transition-interaction: all var(--sys-sem-motion-duration-interaction) var(--sys-sem-motion-ease-interaction);
  --duration-fast: var(--sys-sem-motion-duration-interaction);
  --duration-normal: var(--sys-sem-motion-duration-normal);
  --duration-slow: var(--sys-sem-motion-duration-slow);
  --ease-interaction: var(--sys-sem-motion-ease-interaction);
  --ease-in-out: var(--sys-sem-motion-ease-in-out);
}
```

---

## 6. Multi-Tenant Override Strategy

To modify the theme for a specific sub-application, branding tenant, or dark mode:

### Global Base Theme (Application 1 - Slate / Corporate Blue)
```css
:root {
  --sys-ref-color-brand-hue: 221.2;
  --sys-ref-color-blue-600: var(--sys-ref-color-brand-hue) 83.2% 53.3%;
  --sys-sem-radius-control: var(--sys-ref-radius-md); /* 6px */
}
```

### Tenant Override (Application 2 - Emerald Green / Rounded Playful)
```css
[data-tenant="playful-green"] {
  --sys-ref-color-brand-hue: 142.1;
  --sys-ref-color-blue-600: var(--sys-ref-color-brand-hue) 76.2% 36.3%; /* Switches brand to green */
  --sys-sem-radius-control: var(--sys-ref-radius-xl); /* Switches buttons to 12px rounded */
}
```

### Dark Mode Override
```css
@media (prefers-color-scheme: dark) {
  :root {
    --sys-sem-color-bg-primary: hsl(var(--sys-ref-color-slate-950));
    --sys-sem-color-text-primary: hsl(var(--sys-ref-color-slate-50));
    --sys-sem-color-border-muted: hsl(var(--sys-ref-color-slate-800));
  }
}
```
