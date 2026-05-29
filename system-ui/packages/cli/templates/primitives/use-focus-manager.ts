import * as React from "react";

export interface FocusManagerOptions {
  /** If true, traps focus within the element. Defaults to true. */
  active?: boolean;
  /** Custom element to focus upon mount. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
}

export function useFocusManager(
  containerRef: React.RefObject<HTMLElement | null>,
  options: FocusManagerOptions = {}
) {
  const { active = true, initialFocusRef } = options;
  const previousFocusRef = React.useRef<HTMLElement | null>(null);

  const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
    return Array.from(
      container.querySelectorAll<HTMLElement>(
        'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]'
      )
    ).filter((el) => el.tabIndex !== -1);
  };

  React.useEffect(() => {
    if (!active || typeof window === "undefined") return;

    // Store previous active element
    previousFocusRef.current = document.activeElement as HTMLElement;

    // Apply initial focus
    if (initialFocusRef?.current) {
      initialFocusRef.current.focus();
    } else if (containerRef.current) {
      const focusables = getFocusableElements(containerRef.current);
      if (focusables[0]) {
        focusables[0].focus();
      } else {
        containerRef.current.focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !containerRef.current) return;

      const focusables = getFocusableElements(containerRef.current);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (e.shiftKey) {
        // Shift + Tab: loop back to last element if on first
        if (activeElement === first) {
          last?.focus();
          e.preventDefault();
        }
      } else {
        // Tab: loop to first element if on last
        if (activeElement === last) {
          first?.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Restore focus
      if (previousFocusRef.current && document.body.contains(previousFocusRef.current)) {
        previousFocusRef.current.focus();
      }
    };
  }, [active, containerRef, initialFocusRef]);
}
