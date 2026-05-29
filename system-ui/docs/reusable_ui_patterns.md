# Reusable UI Patterns

This document defines the key layout, interaction, and data display patterns extracted from industry-leading SaaS products (Notion, Linear, Stripe, Vercel) and outlines how they are standardized and shipped as pluggable code modules.

---

## 🧩 Reusable SaaS Pattern Registry

```mermaid
graph TD
    CLI["npx @system-ui/cli add [pattern]"] -->|Injects TSX| LocalComponents["Local Workspace (components/ui/*)"]
    
    subgraph Patterns Catalog
        CmdPalette["command-palette (Linear-style search menu)"]
        DataTable["data-table (Stripe-style grid)"]
        SetupWizard["stepper (Vercel-style setup flow)"]
        NavSidebar["sidebar (Slack-style navigation)"]
    end
    
    CLI --> CmdPalette
    CLI --> DataTable
    CLI --> SetupWizard
    CLI --> NavSidebar
```

---

## 1. Pattern: The Command Palette (`command-palette`)

### Description
An omnipresent modal search interface triggered by `Cmd + K` (Mac) or `Ctrl + K` (Windows) allowing users to run navigation routing, trigger actions, or filter dataset queries instantaneously.

### Where it's Used
*   **Linear**: Universal issue and action search.
*   **Raycast / VS Code**: Action palette.
*   **Slack**: Quick switcher.

### How to Standardize It
*   **Logic Layer**: React custom hook `useCommandPalette` tracking state (`isOpen`, `searchQuery`, `activeIndex`) and handling keyboard listener filters (`ArrowDown`, `ArrowUp`, `Enter`, `Esc`).
*   **Styling Layer**: Tailwind CSS classes mapping to a screen-centered dialog overlay. Group list containers showcase headers, list items feature hover highlights and trailing shortcut badges.

### How to Ship it as a Pluggable Module
*   **CLI Trigger**: `npx @system-ui/cli add command-palette`
*   **Injected File**: `components/ui/command-palette.tsx`
*   **Usage**: Wraps host routing hooks, executing callbacks when selections occur.

---

## 2. Pattern: Ejectable Data Table (`data-table`)

### Description
A flexible, high-density data display structure supporting columns sorting, paginated pages, inline multi-select checkboxes, and quick query status filters.

### Where it's Used
*   **Stripe**: Payment histories and customer list grids.
*   **Vercel**: Deployment history logs.
*   **Linear**: Active sprint issue grids.

### How to Standardize It
*   **Logic Layer**: URL state synchronization. Sort metrics and paginated limits are bound to the router (e.g. `?page=2&sort=created_at`) rather than local state memory, making it highly SEO/RSC friendly.
*   **Styling Layer**: Tailwind CSS grids that adapt automatically to desktop columns and mobile cards. Inline cells use truncation utility classes to avoid layout breakage.

### How to Ship it as a Pluggable Module
*   **CLI Trigger**: `npx @system-ui/cli add data-table`
*   **Injected File**: `components/ui/data-table.tsx`
*   **Usage**: The developer hooks the table data arrays into the props structure.

---

## 3. Pattern: Progressive Dashboard Setup Wizard (`stepper`)

### Description
A step-by-step progress checklist designed to guide users through complex configurations or onboarding pipelines, using progressive disclosure to prevent user fatigue.

### Where it's Used
*   **Stripe**: Connected Account onboarding pages.
*   **Vercel**: Project deployment and repository setup wizards.
*   **Clerk**: Multi-factor user signup flows.

### How to Standardize It
*   **Logic Layer**: A state-machine tracking active steps, validation checks, and browser session caching (holding form entries during page reloads).
*   **Styling Layer**: Visual progress connectors (progress bar lines, active indicator rings, finished status check icons) styled using Tailwind's border variables and transitions.

### How to Ship it as a Pluggable Module
*   **CLI Trigger**: `npx @system-ui/cli add stepper`
*   **Injected File**: `components/ui/stepper.tsx`
*   **Usage**: Developers define an array of Step configurations containing components and validate triggers.

---

## 4. Pattern: The Navigation Sidebar (`sidebar`)

### Description
A collapsible navigation drawer containing dynamic workspace selector menus, quick-search trigger buttons, nested navigation links, and floating user profile badges.

### Where it's Used
*   **Notion**: Personal/team space switcher and document tree navigation.
*   **Slack**: Workspaces nav switcher.
*   **Linear**: Project groupings and personal inbox feeds.

### How to Standardize It
*   **Logic Layer**: Persistent toggle layout state stored in local storage, responsive mobile viewport hooks, and keyboard keyboard navigation loops.
*   **Styling Layer**: Flex columns with fixed layout widths on desktop, responsive overlays on mobile, using design tokens for active highlights (`bg-brand-primary/10`).

### How to Ship it as a Pluggable Module
*   **CLI Trigger**: `npx @system-ui/cli add sidebar`
*   **Injected File**: `components/ui/sidebar.tsx`
*   **Usage**: Injected into the root layout template to wrap main page views.
