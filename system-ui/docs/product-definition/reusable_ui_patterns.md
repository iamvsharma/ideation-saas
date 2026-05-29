# Reusable UI Patterns: SaaS Design Architecture Spec

This document outlines key reusable UI patterns extracted from top-performing SaaS applications (Notion, Linear, Slack, Shopify) designed as standardized, pluggable modules. It defines the exact visual layout, keyboard interaction models, and CLI injection strategies.

---

## 1. Contextual Split-Pane Drawer (Layout Pattern)

### 1. Gap & Description
*   **Description**: A sliding container that transitions in from the viewport's right edge. It presents detailed resource parameters (e.g. metadata, history logs) side-by-side with the primary list view, allowing users to drill down without losing their scroll state or visual context on the main page.
*   **Where it's used**: 
    *   **Linear**: Side panel displaying issue metadata (assignee, cycle, priority) beside the list card grid.
    *   **Slack**: Thread pane sliding open to follow sub-discussions.
    *   **Shopify**: Detail overlay panel for sub-product variations.

### 2. How to Standardize It
*   **Behavior**: Wrap with Radix Dialog primitives (`DialogPrimitive.Root` and `DialogPrimitive.Content`) to handle WAI-ARIA focus traps, keyboard navigation bounds, and scroll locking.
*   **Aesthetics**: Glassmorphic panels featuring translucent border lines, dark mode optimization, and custom entry transitions (e.g., `translate-x` slide-in within `150ms` using custom cubic-bezier).
*   **Props Contract**:
    ```typescript
    export interface DrawerProps {
      open: boolean;
      onClose: () => void;
      children: React.ReactNode;
      size?: "sm" | "md" | "lg"; // Mapped to static widths
    }
    ```

### 3. How to Ship it as a Pluggable Module
*   **CLI command**: `npx @system-ui/cli add drawer`
*   **Files generated**:
    *   `src/components/ui/drawer.tsx`
*   **Dependencies**: Installs `@radix-ui/react-dialog` automatically if not already present.

---

## 2. Command Combo Palette (Interaction Pattern)

### 1. Description
*   **Description**: An overlay dialog serving as a central command hub for keyboard-first navigation and rapid execution of common commands.
*   **Where it's used**:
    *   **Linear**: `Cmd+K` palette to create issues, edit settings, and assign issues.
    *   **Vercel**: Navigation across dashboards and projects.
    *   **GitHub**: `Cmd+K` Command Bar for global search.

### 2. How to Standardize It
*   **Behavior**: Combines fuzzy search logic with a scrollable item index list. Pressing `ArrowDown` or `ArrowUp` updates the active list item index, auto-scrolling it into view. Pressing `Enter` executes the command's action and dismisses the dialog.
*   **Aesthetics**: Minimalist slate-accented list items, absolute positioned legends in the footer, search inputs with neutral overlays, and high-contrast focus rings.
*   **Props Contract**:
    ```typescript
    export interface CommandItem {
      id: string;
      title: string;
      description?: string;
      category?: string;
      shortcut?: string;
      action: () => void;
    }
    ```

### 3. How to Ship it as a Pluggable Module
*   **CLI command**: `npx @system-ui/cli add command-palette`
*   **Files generated**:
    *   `src/components/ui/command-palette.tsx`
*   **Dependencies**: Uses `@system/primitives` (for `useKeyboardShortcut` hook coordination) and `@radix-ui/react-dialog` behavior.

---

## 3. Inline Slash Autocomplete (Interaction Pattern)

### 1. Description
*   **Description**: A context-sensitive popover list that surfaces command options inline inside text areas or input controls immediately upon typing a `/` delimiter.
*   **Where it's used**:
    *   **Notion**: Creating list items, inserting blocks, modifying text node formats.
    *   **Confluence**: Block macros insertion.
    *   **Slack**: In-editor actions (e.g. `/away`, `/leave`).

### 2. How to Standardize It
*   **Behavior**: Listen for the `/` input inside text fields using cursor selection pointers. Filter options based on characters typed after the slash. Arrow keys navigate options inside the popup list, and `Enter` inserts the selected component or executes the callback, returning focus back to the input.
*   **Aesthetics**: Light, micro-shadow floating menus with a border border-gray-200. Clear typographic contrast between title and description.
*   **Props Contract**:
    ```typescript
    export interface SlashCommand {
      id: string;
      title: string;
      description?: string;
      execute: (insertedText: string) => void;
    }
    ```

### 3. How to Ship it as a Pluggable Module
*   **CLI command**: `npx @system-ui/cli add slash-command-input`
*   **Files generated**:
    *   `src/components/ui/slash-command-input.tsx`

---

## 4. Build-Time Stack & Grid (Data Display / Layout Pattern)

### 1. Description
*   **Description**: Layout wrappers that standardize alignment, flex, grid distributions, and gap spacing to avoid ad-hoc CSS layout calculations and ensure unified spacing structures across all sub-pages.
*   **Where it's used**:
    *   **Chakra UI**: `Stack`, `Flex`, and `Grid` layout containers.
    *   **Linear & Notion**: Grid dashboards and list items alignments.

### 2. How to Standardize It
*   **Behavior**: Purely structural wrappers that map direction, columns, alignment, and gap props directly to static Tailwind CSS v4 class name strings at build time. No runtime styling tax.
*   **Props Contract**:
    ```typescript
    export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
      direction?: "row" | "column" | "row-reverse" | "column-reverse";
      align?: "start" | "center" | "end" | "stretch";
      justify?: "start" | "center" | "end" | "between" | "around";
      gap?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16;
    }
    ```

### 3. How to Ship it as a Pluggable Module
*   **CLI command**: `npx @system-ui/cli add layout`
*   **Files generated**:
    *   `src/components/ui/layout.tsx` (Contains both `Stack` and `Grid` layouts).
