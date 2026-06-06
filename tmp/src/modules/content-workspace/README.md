# Content Workspace Module

A reusable, pluggable, UI-agnostic layout architecture for building multi-column editor workspaces.

## Features

- **Structural Layouts:** Provides a robust 3-column architecture (Left Sidebar, Editor Canvas, Right Sidebar).
- **UI-Agnostic:** Does not enforce colors, typography, or themes. All visual styles are injected via Tailwind classes.
- **Smooth Transitions:** Enterprise-grade animations for panel collapsing/expanding without content reflow jitter.
- **Accessibility:** Built-in `aria-hidden` and `data-state` management for sidebars.
- **Zero App Coupling:** Fully independent. Designed to be imported by feature modules (e.g., `blog-module`, `doc-editor`).

## Component API

```tsx
import { EditorLayout } from "@/modules/content-workspace";

<EditorLayout
  leftSidebar={<MyLeftPanel />}
  editor={<MyEditorInstance />}
  rightSidebar={<MyRightPanel />}
  leftOpen={isLeftOpen}
  rightOpen={isRightOpen}
  leftSidebarClassName="w-[280px]"
  rightSidebarClassName="w-[320px]"
  className="bg-gray-50 dark:bg-gray-900 border-t"
/>
```

## Architecture

This module adheres to Clean Architecture boundaries:
- **No external dependencies** (except generic layout styling libraries like `clsx` / `tailwind-merge`).
- **No domain logic**.
- **No editor specifics**. It simply accepts `ReactNode` props.
