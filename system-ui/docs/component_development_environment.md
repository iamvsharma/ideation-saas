# Component Development Environment: Ladle vs. Storybook

This document defines the component isolation and visual testing environment strategy, comparing Ladle and Storybook, and outlines configuration setups and folder structures.

---

## 🎨 Local Visual Dev Loop

```mermaid
graph TD
    Developer["Developer edits components/button.tsx"] --> LocalServer["Ladle Dev Server (Vite)"]
    LocalServer -->|Fast HMR (Hot Module Replacement)| Sandbox["Sandbox Visual Frame"]
    
    subgraph Stories Isolation
        ButtonStory["button.stories.tsx"] --> Sandbox
        InputStory["input.stories.tsx"] --> Sandbox
    end
    
    A11yAuditor["Ladle A11y Plugin"] -.->|Real-time scan| Sandbox
    ThemeToggle["Dark Mode Switcher"] -.->|Toggle CSS variables| Sandbox
```

---

## 1. Recommended Tool: Ladle (Vite-Powered Storybook Alternative)

We recommend **Ladle** as the primary component isolation and visual testing environment for our monorepo.

### Core Drivers
*   **Startup Speed**: Powered by Vite and `esbuild`, Ladle starts in under 1 second and performs Hot Module Replacement (HMR) in milliseconds. Storybook (even with Vite) takes significantly longer to spin up.
*   **Minimal Dependency Footprint**: Ladle installs as a single dependency (`@ladle/react`), compared to Storybook which requires dozens of packages and custom configuration wrappers.
*   **Story Format Compatibility**: Ladle uses the standard Component Story Format (CSF v3). This means if the project ever outgrows Ladle, migrating to Storybook requires zero changes to the story files.

---

## 2. Ladle vs. Storybook Feature Comparison

| Feature | Ladle (Recommended) | Storybook (Alternative) |
| :--- | :--- | :--- |
| **Build Tool** | Native Vite | Custom Webpack or Vite wrapper |
| **Startup Time** | 🚀 **< 1 second** | 🐢 **5 to 15 seconds** |
| **Installation Size**| ~20MB (Single package) | ~150MB+ (Many dependencies) |
| **Configuration** | Zero Config (Auto-detects stories) | Custom `.storybook` setup directory |
| **Standard Format** | CSF v3 (Standard `export const`) | CSF v3 |
| **Ecosystem Addons** | Core plugins built-in | Massive library of third-party plugins |

---

## 3. Setup Steps

We configure Ladle within our `/apps/sandbox` workspace so developers can test components locally:

### Step A: Install Ladle in the Sandbox
```bash
# Install React dependencies and Ladle wrapper
pnpm --filter sandbox add -D @ladle/react
```

### Step B: Configure Scripts in `apps/sandbox/package.json`
```json
{
  "scripts": {
    "dev": "ladle serve",
    "build": "ladle build"
  }
}
```

### Step C: Configure global CSS in `.ladle/config.mjs`
To ensure Tailwind v4 design tokens are resolved within the Ladle frame:
```javascript
export default {
  stories: [
    "../../packages/components/**/*.stories.tsx",
    "../../packages/patterns/**/*.stories.tsx"
  ],
  addons: {
    theme: {
      enabled: true,
      default: "light"
    }
  }
};
```

---

## 4. Folder Structure (Colocated Stories)

To ensure high-speed development, stories are colocated directly next to component files:

```text
packages/components/src/
├── button.tsx            # Component markup
├── button.stories.tsx    # Ladle/Storybook stories file
└── input.tsx
packages/patterns/src/
├── command-palette.tsx
└── command-palette.stories.tsx
```

---

## 5. Recommended Plugins & Features

Ladle includes standard plugins out of the box, which we configure for SaaS development:

*   **Dark Mode Toggle**: Swaps the HTML `data-theme` attribute (or toggles `class="dark"`), mapping design tokens to Tailwind v4 variables in real time.
*   **Accessibility (a11y) Auditing**: Natively runs `axe-core` inside the iframe frame to flag accessibility issues during local development.
*   **Responsive Viewport Switcher**: Quickly resizes the component viewport to check layouts on mobile, tablet, and widescreen layouts.
