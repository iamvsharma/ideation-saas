import * as React from "react";

export interface UseDropdownProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  items?: string[];
}

export function useDropdown({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  items = [],
}: UseDropdownProps = {}) {
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : localOpen;

  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const typeaheadBufferRef = React.useRef("");
  const typeaheadTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (controlledOpen === undefined) {
        setLocalOpen(nextOpen);
      }
      if (onOpenChange) {
        onOpenChange(nextOpen);
      }
    },
    [controlledOpen, onOpenChange]
  );

  const handleTypeahead = React.useCallback(
    (char: string): number => {
      if (typeaheadTimeoutRef.current) {
        clearTimeout(typeaheadTimeoutRef.current);
      }

      typeaheadBufferRef.current += char.toLowerCase();
      
      // Clear buffer after 1 second of inactivity
      typeaheadTimeoutRef.current = setTimeout(() => {
        typeaheadBufferRef.current = "";
      }, 1000);

      const query = typeaheadBufferRef.current;
      const matchIndex = items.findIndex((item) =>
        item.toLowerCase().startsWith(query)
      );

      return matchIndex;
    },
    [items]
  );

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === " " || e.key === "Enter") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const handleContentKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }

    // Typeahead handling on item character typing
    if (e.key.length === 1 && /[a-z0-9]/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const matchIdx = handleTypeahead(e.key);
      if (matchIdx !== -1 && contentRef.current) {
        // Query items and focus matched index
        const itemNodes = contentRef.current.querySelectorAll('[role="menuitem"]');
        const targetNode = itemNodes[matchIdx] as HTMLElement | undefined;
        targetNode?.focus();
      }
    }
  };

  React.useEffect(() => {
    return () => {
      if (typeaheadTimeoutRef.current) {
        clearTimeout(typeaheadTimeoutRef.current);
      }
    };
  }, []);

  return {
    isOpen,
    setOpen,
    triggerProps: {
      ref: triggerRef,
      onClick: () => setOpen(!isOpen),
      onKeyDown: handleTriggerKeyDown,
      "aria-haspopup": "menu" as const,
      "aria-expanded": isOpen,
    },
    contentProps: {
      ref: contentRef,
      onKeyDown: handleContentKeyDown,
    },
    typeaheadSearch: handleTypeahead,
  };
}
export type UseDropdownResult = ReturnType<typeof useDropdown>;
