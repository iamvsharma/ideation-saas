import * as React from "react";

export interface UseTooltipProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayDuration?: number;
}

export function useTooltip({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  delayDuration = 300,
}: UseTooltipProps = {}) {
  const [localOpen, setLocalOpen] = React.useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : localOpen;

  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentId = React.useId();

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

  const openWithDelay = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setOpen(true);
    }, delayDuration);
  }, [delayDuration, setOpen]);

  const closeWithDelay = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  }, [setOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setOpen(false);
    }
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return {
    isOpen,
    setOpen,
    triggerProps: {
      "aria-describedby": isOpen ? contentId : undefined,
      "data-state": isOpen ? ("open" as const) : ("closed" as const),
      onPointerEnter: openWithDelay,
      onPointerLeave: closeWithDelay,
      onFocus: () => setOpen(true),
      onBlur: () => setOpen(false),
      onKeyDown: handleKeyDown,
    },
    contentProps: {
      id: contentId,
      role: "tooltip" as const,
      "data-state": isOpen ? ("open" as const) : ("closed" as const),
    },
  };
}

export type UseTooltipResult = ReturnType<typeof useTooltip>;
