# UX Micro-Interactions Specification

This document defines the high-fidelity micro-interactions, transition timings, optimistic feedback sequences, and perceived loading optimizations designed to make our pluggable UI feel highly responsive, fluid, and premium.

---

## ⏱️ Interaction Timing Standards

We standardise on three speed levels based on human perception limits:
1.  **Instant/High-frequency (80ms - 120ms)**: Used for hover highlights, focus shifts, and command dropdown triggers. Action feels direct and immediate.
2.  **Standard Layout Shifts (150ms - 200ms)**: Used for collapsible sidebars, slide-out drawers, and modal overlays. Action feels smooth and physically anchored.
3.  **Extended Success/State Morphs (800ms - 1000ms)**: Used to display checkmarks or completion indicators before returning elements to their resting state.

---

## 1. Interaction: Keyboard list Highlight Spring

### Description
Visually moves the focus highlight between item rows in command menus, combobox lists, or sidebar navigation lists without jumpy visual flashes.

### Trigger
`ArrowDown` / `ArrowUp` keypress, or mouse pointer hover.

### Expected Timing
*   **Duration**: `100 ms`
*   **CSS Cubic Bezier**: `cubic-bezier(0.16, 1, 0.3, 1)` (Ultra-smooth deceleration)

### Implementation Hint
Instead of applying border-highlight classes directly onto separate option nodes (which causes hard visual jumps), use an absolute-positioned highlight background block behind the list. Animate its vertical translate height and offset using CSS transitions:
```css
.sys-list-highlight {
  transition: transform 100ms cubic-bezier(0.16, 1, 0.3, 1), height 100ms ease;
  will-change: transform, height;
}
```

---

## 2. Interaction: Delayed Loading Skeleton (Perceived Speed Boost)

### Description
Prevents layout "flickering" on fast network connections. If a database query loads in under 200ms, the loading skeleton is never displayed; the screen switches straight from idle to content.

### Trigger
Initial mounting of an asynchronous loading layout.

### Expected Timing
*   **Appearance Delay**: `200 ms` (Skeleton remains invisible if the data resolves within this window).
*   **Fading Transition**: `150 ms` opacity transition once visible.

### Implementation Hint
Configure the skeleton loader component with a deferred rendering state:
```tsx
export function DelayedSkeleton({ children, isLoading }) {
  const [shouldRender, setShouldRender] = React.useState(false);

  React.useEffect(() => {
    if (!isLoading) {
      setShouldRender(false);
      return;
    }
    const timer = setTimeout(() => setShouldRender(true), 200);
    return () => clearTimeout(timer);
  }, [isLoading]);

  if (!shouldRender) return null;
  return <div className="animate-pulse bg-gray-200 rounded">{children}</div>;
}
```

---

## 3. Interaction: Button Success Morph

### Description
Transitioning a button from loading state into a temporary "success check" visual morph state. This provides immediate optimistic feedback before refreshing the view or closing the modal container.

### Trigger
Form submission resolution or API action success confirmation.

### Expected Timing
*   **Loading-to-Success morph**: `150 ms`
*   **Success visual holding state**: `1000 ms`
*   **Reset back to default**: `150 ms`

### Implementation Hint
Manage the visual states using a state status variable (`'idle' | 'loading' | 'success'`) and transition scale properties:
```tsx
// TSX Component snippet
<button className="relative overflow-hidden transition-all duration-150">
  <span className={`transition-transform duration-150 ${status === 'success' ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
    Submit Request
  </span>
  <span className={`absolute inset-0 flex items-center justify-center transition-transform duration-150 ${status === 'success' ? 'translate-y-0 scale-100' : 'translate-y-full scale-75'}`}>
    <CheckIcon className="w-5 h-5 text-green-500" />
  </span>
</button>
```

---

## 4. Interaction: Elastic Spring Popover Reveal

### Description
Dropdown dialogs, combobox menus, and contextual menu overlays scale up elastically from their trigger elements, creating a realistic, physics-based expansion feeling.

### Trigger
Menu activation button click, input hover, or `Cmd+K` command keystroke.

### Expected Timing
*   **Transition Duration**: `120 ms`
*   **Easing**: `cubic-bezier(0.34, 1.56, 0.64, 1)` (Slight overshoot spring curve)

### Implementation Hint
Configure Tailwind CSS v4 variables directly inside the component style block:
```css
.sys-popover-menu {
  transform-origin: top center;
  transition: transform 120ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 100ms ease;
}
.sys-popover-menu[data-state="closed"] {
  transform: scale(0.95);
  opacity: 0;
}
.sys-popover-menu[data-state="open"] {
  transform: scale(1);
  opacity: 100%;
}

---

## 5. Interaction: Optimistic List Insertion

### Description
Immediately inserts a new item card or row in a dataset grid when a user executes a creation event, sliding down the container smoothly before the network request resolves.

### Trigger
Adding a card (e.g. Linear list card creation) or submitting a form.

### Expected Timing
*   **Slide entry duration**: `180 ms`
*   **CSS Bezier**: `cubic-bezier(0.16, 1, 0.3, 1)`

### Implementation Hint
Wrap list insertion nodes inside a collapsible height animation container. Set `height: 0` initially, transitioning to `auto` or a fixed height limit to prevent layout shifts from snapping.
```tsx
export function OptimisticItem({ children, isInserting }) {
  return (
    <div className={`transition-all duration-200 overflow-hidden ${isInserting ? 'h-0 opacity-0' : 'h-12 opacity-100'}`}>
      {children}
    </div>
  );
}
```

---

## 6. Interaction: Focus Ring Halo Activation

### Description
A soft, breathing blue border ring that expands outward from focused form controls or buttons, avoiding default visual snaps.

### Trigger
Focus event via sequential keyboard navigation (`Tab` or `Shift+Tab`).

### Expected Timing
*   **Transition Duration**: `120 ms`
*   **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)`

### Implementation Hint
Transition the CSS `box-shadow` values from a zero-spread transparent shadow to a 3px blue shadow overlay.
```css
.sys-input-focus:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.4);
  transition: box-shadow 120ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 7. Interaction: Non-Linear Micro-Progress Bar

### Description
A razor-thin indicator sliding along the screen's top header margin during page routing transitions or heavy API tasks. It accelerates to 60% immediately, crawls to 90% while waiting for completion, and snaps to 100% on resolution.

### Trigger
Route navigation start or form submission.

### Expected Timing
*   **Fade-in Duration**: `100 ms`
*   **Completion Fade-out**: `150 ms`

### Implementation Hint
Animate progress width using non-linear scale updates or step thresholds, then hide with transition opacity.
```css
.sys-progress-bar {
  height: 2px;
  background-color: var(--sys-color-brand-primary);
  transition: width 200ms cubic-bezier(0.1, 0.8, 0.1, 1), opacity 150ms ease;
}
```
```
