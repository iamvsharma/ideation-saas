# Keyboard-First UX Definition

This document outlines the UX philosophy, global shortcut mappings, component-level behaviors, accessibility considerations, and conflict resolution strategies to ensure a mouse-free, high-productivity developer and user experience.

---

## 🎹 Keyboard UX Architecture

```mermaid
graph TD
    Root["Keyboard Shortcut Registry (Global)"] --> Scopes["Active Scopes & Priorities"]
    Scopes -->|Scope: Global| GlobalCmd["Cmd+K / Omnipresent Shortcuts"]
    Scopes -->|Scope: Scoped Card| ScopedCmd["useKeyboardShortcut (scopedRef)"]
    Scopes -->|Scope: Overlay| FocusTrap["useFocusManager (Dialog/Dropdown Loop)"]
    
    subgraph Components
        GlobalCmd --> CommandPalette["Command Palette Dialog"]
        FocusTrap --> Modal["Dialog Content"]
        ScopedCmd --> ComponentAction["Local Action Handler"]
    end
```

---

## 1. Keyboard UX Philosophy

Our system treats the keyboard as a **first-class citizen**, rather than an accessibility afterthought. Inspired by toolsets like Notion, Linear, and VS Code, the keyboard-first UX aims to maximize speed, minimize cognitive load, and reduce friction for power users.

### Core Tenets
*   **Zero-Mouse Navigation**: Users should be able to perform 100% of core actions (search, navigation, task execution, data input) without touching a pointer device.
*   **Visual Transparency**: Focus indicators remain hidden during mouse interactions (preventing visual clutter) but appear prominently during keyboard navigation (`focus-visible`).
*   **Contextual Overrides**: Key events bubble correctly. For example, pressing `Esc` should close an active dropdown menu first, then clear active selection inputs, and finally close the parent modal if pressed again.

---

## 2. Global Shortcut Map

Below are the default global hotkeys registered at the root level:

| Shortcut | Action | Description | Scope |
| :--- | :--- | :--- | :--- |
| `Cmd + K` / `Ctrl + K` | **Open Command Palette** | Shows omnipresent search and command action window. | Global |
| `Esc` | **Dismiss/Clear** | Closes active overlay, modal, dropdown, or clears focus. | Contextual |
| `?` | **Help Sheet** | Opens modal displaying all active keyboard shortcuts. | Global |
| `G` then `D` | **Go to Dashboard** | Sequential key combo mapping to home dashboard routing. | Global |
| `G` then `S` | **Go to Settings** | Sequential key combo mapping to app settings panel. | Global |
| `G` then `P` | **Go to Profile** | Sequential key combo mapping to user profile page. | Global |

---

## 3. Component-Level Keyboard Behaviors

Pluggable components injected into the app must follow strict behavioral rules:

### A. Dialog / Modal (Focus Trap)
*   **Trigger**: Pressing `Enter`/`Space` on a trigger button launches the dialog.
*   **Focus Trap**: Tab focus is locked inside the dialog. Pressing `Tab` at the end of the modal loops focus back to the first interactive element.
*   **Dismissal**: Pressing `Esc` closes the dialog.
*   **Focus Restoration**: Closing the dialog programmatically returns focus to the button that originally triggered it.

### B. Combobox / Select (List Navigation)
*   **Navigation**: `ArrowDown` / `ArrowUp` changes the active list selection.
*   **Selection**: `Enter` selects the active item and closes the menu list.
*   **Auto-Scroll**: The menu container scrolls automatically to keep the keyboard-focused item in view.

### C. Dropdown Menu
*   **Trigger**: `ArrowDown` or `Enter` on the dropdown button opens the menu and focuses the first item.
*   **Typeahead**: Pressing alpha characters (e.g., "d") moves focus to the first item starting with that letter.

### D. Tabs
*   **Arrow Navigation**: `ArrowRight` / `ArrowLeft` (horizontal) or `ArrowDown` / `ArrowUp` (vertical) changes focused tabs.
*   **Home / End**: Focuses the first or last tab in the list.

---

## 4. Accessibility (A11y) & Conflict Resolution

### Accessibility Considerations
*   **Focus Rings**: Every interactive component must feature a high-contrast focus ring style under Tailwind's `focus-visible` state:
    ```css
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2
    ```
*   **Aria-ActiveDescendant**: For virtual lists (like search comboboxes), instead of physically moving DOM focus between items, the input tag uses `aria-activedescendant="item-id"` pointing to the active item, keeping screen readers informed.

### Conflict Resolution Strategy
When multiple components or plugins inject shortcuts dynamically, conflict namespaces are resolved systematically:
1.  **Scoping / Boundaries**: Listeners can be bound to target elements using a `scopeRef`. If target element is not focused, the event is ignored.
2.  **Priority Scoring**: Shortcuts register with a priority score (integer). High-priority hotkeys override lower-priority keys.
3.  **Propagation Interception**: If a shortcut match is found, the register handler calls `e.preventDefault()` to stop browser defaults or bubble propagation, preventing duplicate triggers.

---

## 5. Technical Implementation Strategy

We deliver keyboard-first tools as hooks and context providers inside the core `@system/primitives` package.

### A. Dynamic Keyboard Shortcut Handler (`useKeyboardShortcut`)
Managed via a unified event listener registry:

```typescript
// Located at packages/primitives/src/use-keyboard-shortcut.ts
export function useKeyboardShortcut(
  shortcutExpression: string, // e.g. "meta+k"
  callback: (e: KeyboardEvent) => void,
  options: ShortcutOptions = {}
) {
  // Registers shortcut, priority score, and scopeRef into global registry
}
```

### B. Interactive Container Focus Trap (`useFocusManager`)
Enforces roving focus index and focus locking boundaries:

```typescript
// Located at packages/primitives/src/use-focus-manager.ts
export function useFocusManager(
  containerRef: React.RefObject<HTMLElement | null>,
  options: FocusManagerOptions = {}
) {
  // Traps Tab/Shift+Tab focus, applies initialFocusRef, and restores focus on unmount
}
```
