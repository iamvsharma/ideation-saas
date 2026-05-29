import * as React from "react";

export interface UseButtonProps {
  /** Renders the button as disabled. */
  disabled?: boolean;
  /** Renders the button in a loading state. */
  loading?: boolean;
  /** Renders the button in a success state. */
  success?: boolean;
  /** Type of the HTML button element. Defaults to "button". */
  type?: "button" | "submit" | "reset";
  /** Click handler. */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** Custom ARIA role. Defaults to "button". */
  role?: string;
  /** Polymorphic slot composition marker (Radix-like). */
  asChild?: boolean;
}

export interface UseButtonResult {
  /** Props to spread onto the button node. */
  buttonProps: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    "data-state": "idle" | "hover" | "active" | "disabled" | "loading" | "success";
    "aria-busy"?: boolean;
  };
}

export function useButton(props: UseButtonProps): UseButtonResult {
  const {
    disabled = false,
    loading = false,
    success = false,
    type = "button",
    onClick,
    role = "button",
    asChild = false,
  } = props;

  const [state, setState] = React.useState<"idle" | "hover" | "active" | "disabled" | "loading" | "success">("idle");

  // Sync disabled/loading/success properties with the state machine
  React.useEffect(() => {
    if (disabled) {
      setState("disabled");
    } else if (loading) {
      setState("loading");
    } else if (success) {
      setState("success");
    } else {
      setState("idle");
    }
  }, [disabled, loading, success]);

  const isDisabled = disabled || loading || success;

  const handleMouseEnter = () => {
    if (isDisabled) return;
    setState("hover");
  };

  const handleMouseLeave = () => {
    if (isDisabled) return;
    setState("idle");
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    setState("active");
  };

  const handleMouseUp = () => {
    if (isDisabled) return;
    setState("hover");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return;
    if (e.key === " " || e.key === "Enter") {
      setState("active");
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isDisabled) return;
    if (e.key === " " || e.key === "Enter") {
      setState("hover");
    }
  };

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onClick?.(e);
  };

  return {
    buttonProps: {
      type: asChild ? undefined : type,
      role: role,
      disabled: disabled, // standard disabled attribute
      "aria-disabled": isDisabled ? true : undefined,
      "aria-busy": loading ? true : undefined,
      "data-state": state,
      tabIndex: isDisabled ? -1 : 0,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onMouseDown: handleMouseDown,
      onMouseUp: handleMouseUp,
      onKeyDown: handleKeyDown,
      onKeyUp: handleKeyUp,
      onClick: handleButtonClick,
    },
  };
}
