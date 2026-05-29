import * as React from "react";

export interface UseTabsProps {
  /** The default selected value for uncontrolled tabs. */
  defaultValue?: string;
  /** The controlled selected value. */
  value?: string;
  /** Callback when selected value changes. */
  onValueChange?: (value: string) => void;
  /** Layout orientation of tabs. Defaults to "horizontal". */
  orientation?: "horizontal" | "vertical";
  /** Selection activation behavior on keyboard navigation. Defaults to "automatic". */
  activationMode?: "automatic" | "manual";
}

export interface UseTabsResult {
  /** The currently active/selected tab identifier. */
  selectedValue: string;
  /** Setter function to manually select/activate a tab. */
  setSelectedValue: (value: string) => void;
  /** Props to spread onto the container element representing the tab list. */
  tabListProps: {
    role: "tablist";
    "aria-orientation": "horizontal" | "vertical";
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => void;
  };
  /**
   * Helper function returning props for a single tab trigger.
   * @param value Unique key identifying the tab.
   * @param options Configuration for this trigger (e.g. disabled status).
   */
  getTriggerProps: (
    value: string,
    options?: { disabled?: boolean }
  ) => {
    id: string;
    role: "tab";
    "aria-selected": boolean;
    "aria-controls": string;
    "data-value": string;
    "data-orientation": "horizontal" | "vertical";
    "data-state": "active" | "inactive";
    disabled: boolean | undefined;
    tabIndex: number;
    onClick: (e: React.MouseEvent<HTMLElement>) => void;
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => void;
  };
  /**
   * Helper function returning props for a single tab panel.
   * @param value Unique key matching the tab trigger.
   */
  getPanelProps: (value: string) => {
    id: string;
    role: "tabpanel";
    "aria-labelledby": string;
    hidden: boolean;
    tabIndex: number;
    "data-state": "active" | "inactive";
  };
}

export function useTabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  orientation = "horizontal",
  activationMode = "automatic",
}: UseTabsProps = {}): UseTabsResult {
  const [localValue, setLocalValue] = React.useState(defaultValue || "");

  const isControlled = controlledValue !== undefined;
  const selectedValue = isControlled ? controlledValue : localValue;

  const setSelectedValue = React.useCallback(
    (nextValue: string) => {
      if (!isControlled) {
        setLocalValue(nextValue);
      }
      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange]
  );

  const baseId = React.useId();

  // Tablist container keyboard navigation (Roving Focus / Focus loop)
  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      const target = e.target as HTMLElement;
      if (target.getAttribute("role") !== "tab") return;

      const container = e.currentTarget;
      // Query focusable tab triggers (excluding disabled ones)
      const tabs = Array.from(
        container.querySelectorAll<HTMLElement>(
          '[role="tab"]:not([disabled]):not([aria-disabled="true"])'
        )
      );

      if (tabs.length === 0) return;

      const currentIndex = tabs.indexOf(target);
      if (currentIndex === -1) return;

      let nextIndex = -1;
      const isHorizontal = orientation === "horizontal";
      const isVertical = orientation === "vertical";

      switch (e.key) {
        case "ArrowRight":
          if (isHorizontal) {
            nextIndex = (currentIndex + 1) % tabs.length;
          }
          break;
        case "ArrowLeft":
          if (isHorizontal) {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          }
          break;
        case "ArrowDown":
          if (isVertical) {
            nextIndex = (currentIndex + 1) % tabs.length;
          }
          break;
        case "ArrowUp":
          if (isVertical) {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          }
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        default:
          break;
      }

      if (nextIndex !== -1) {
        e.preventDefault();
        const nextTab = tabs[nextIndex];
        if (nextTab) {
          nextTab.focus();
          if (activationMode === "automatic") {
            const nextValue = nextTab.getAttribute("data-value");
            if (nextValue) {
              setSelectedValue(nextValue);
            }
          }
        }
      }
    },
    [orientation, activationMode, setSelectedValue]
  );

  const getTriggerProps = React.useCallback(
    (val: string, options?: { disabled?: boolean }) => {
      const isDisabled = options?.disabled;
      const isActive = selectedValue === val;

      return {
        id: `${baseId}-trigger-${val}`,
        role: "tab" as const,
        "aria-selected": isActive,
        "aria-controls": `${baseId}-panel-${val}`,
        "data-value": val,
        "data-orientation": orientation,
        "data-state": isActive ? ("active" as const) : ("inactive" as const),
        disabled: isDisabled,
        // Active tab can be focused. Inactive tabs are focusable only via arrow keys.
        tabIndex: isActive && !isDisabled ? 0 : -1,
        onClick: (e: React.MouseEvent<HTMLElement>) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          setSelectedValue(val);
        },
        onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
          if (isDisabled) return;
          if (activationMode === "manual" && (e.key === " " || e.key === "Enter")) {
            e.preventDefault();
            setSelectedValue(val);
          }
        },
      };
    },
    [baseId, selectedValue, orientation, activationMode, setSelectedValue]
  );

  const getPanelProps = React.useCallback(
    (val: string) => {
      const isActive = selectedValue === val;
      return {
        id: `${baseId}-panel-${val}`,
        role: "tabpanel" as const,
        "aria-labelledby": `${baseId}-trigger-${val}`,
        hidden: !isActive,
        tabIndex: 0, // Make the panel focusable for screen readers if it contains focusable elements or text
        "data-state": isActive ? ("active" as const) : ("inactive" as const),
      };
    },
    [baseId, selectedValue]
  );

  return {
    selectedValue,
    setSelectedValue,
    tabListProps: {
      role: "tablist" as const,
      "aria-orientation": orientation,
      onKeyDown: handleKeyDown,
    },
    getTriggerProps,
    getPanelProps,
  };
}
