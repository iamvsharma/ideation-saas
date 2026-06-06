# Performance Budgets Definition

This document outlines the bundle size limits, interaction latency targets, rendering performance budgets, and optimization and telemetry guidelines for the pluggable UI system.

---

## ⚡ Performance Targets Summary

| Metric | Target (Strict) | Target (Ideal) | Measurement Method |
| :--- | :--- | :--- | :--- |
| **Tokens Core Bundle** | `< 2 KB` | `< 1 KB` | Gzipped CSS variable bundle size |
| **Primitives Core Bundle** | `< 15 KB` | `< 10 KB` | Gzipped JS import bundle size |
| **Component Size (Avg)** | `< 2.5 KB` | `< 1.5 KB` | Individual module size checking |
| **INP (Interaction to Next Paint)**| `< 100 ms` | `< 50 ms` | Chrome DevTools Performance Trace |
| **TBT (Total Blocking Time)** | `< 150 ms` | `< 80 ms` | Lighthouse / Web-Vitals telemetry |

---

## 1. Budget per Component Type (Gzipped JS / Render Overhead)

To maintain maximum application responsiveness during runtime, components are categorized with strict resource caps:

### A. Simple Controls (Button, Badge, Toggle, Input)
*   **JS Size Cap**: `1.5 KB`
*   **Render Runtime Overhead**: `< 2 ms`
*   **A11y Mutation Cost**: Zero layout shifts during status changes.

### B. Interactive Overlays (Dialog, Drawer, Popover, Tooltip)
*   **JS Size Cap**: `3.5 KB`
*   **Open Latency (Trigger-to-Paint)**: `< 16 ms` (rendered within 1 monitor frame).
*   **Focus-Trap Setup Cost**: `< 5 ms` on mount.

### C. Complex Data Handlers (Combobox, Data Table, Tabs)
*   **JS Size Cap**: `7.0 KB`
*   **Render Overhead (100 Rows)**: `< 30 ms` initial render.
*   **Filter/Search Keypress Latency**: `< 12 ms`.

---

## 2. Optimization Strategies

### A. Dynamic Tree-Shaking & Sub-path Exports
Our build toolchain (`tsup`) bundles components into separate sub-paths rather than a single monolith. Host apps only import what they use:
```typescript
// Optimised import path - only pulls Combobox code (7KB), leaving other code out
import { useCombobox } from "@system/primitives/combobox";
```

### B. CSS Containment & Layout Deferral
For heavy dashboard screens with many collapsed folders, tabs, or off-screen sidebars, we inject native CSS containment:
```css
/* Placed on collapsed panels to skip layout calculation and painting */
.sys-panel-hidden {
  content-visibility: auto;
  contain-intrinsic-size: 0 500px; /* Placeholder sizes */
}
```

### C. Native List Virtualization Templates
Pluggable dropdowns or select lists expecting more than 100 items will be scaffolded with virtualization hooks (using clean `useVirtualizer` layouts). This restricts the DOM tree size, rendering only visible list nodes.

### D. Zero-Runtime CSS Engine (Tailwind v4)
By using Tailwind CSS v4, we completely eliminate the JS parsing and runtime styling cost associated with CSS-in-JS libraries (like styled-components or Emotion). All classes compile down to a static stylesheet utility.

---

## 3. Monitoring & Guardrails

We integrate performance monitoring directly into the development loop:

```mermaid
graph LR
    Commit["Developer Commit"] --> CI["CI Pipeline Execution"]
    CI --> SizeCheck["size-limit verification"]
    SizeCheck -->|Passes limit?| Deploy["Merge & Release"]
    SizeCheck -->|Exceeds limit?| Fail["Block Merge (Fix Bloat)"]
```

### A. CI Integration (`size-limit`)
We use `@size-limit/preset-app` in our Turborepo setup (`package.json`) to track size changes on every commit. If a pull request increases a component's bundle size beyond its budget, the build pipeline fails.

### B. Runtime Telemetry (Opt-in)
The system root `SystemProvider` includes a lightweight, tree-shakable web-vitals reporting tracker:
```typescript
import { onINP, onLCP } from "web-vitals";

export function reportSystemPerformance(endpoint: string) {
  onINP((metric) => sendToAnalytics(endpoint, metric));
  onLCP((metric) => sendToAnalytics(endpoint, metric));
}
```
If enabled, this reports real-world metrics (INP, LCP) from the user's dashboard directly to the client's telemetry collector.
