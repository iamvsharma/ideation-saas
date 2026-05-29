import * as React from "react";

export interface UseLoadingProps {
  /** Indicates whether the underlying async operation is currently loading. */
  isLoading: boolean;
  /** Delay (in ms) before showing the loader. Prevents flickering on fast connections. Defaults to 200. */
  delay?: number;
  /** Minimum duration (in ms) to hold the loader in the visible state once shown. Defaults to 500. */
  minDuration?: number;
}

export interface UseLoadingResult {
  /** True when the loading indicator should be rendered in the DOM. */
  shouldRender: boolean;
  /** True when the loading indicator should be visually visible (e.g. opacity: 1). */
  isVisible: boolean;
  /** Props to spread onto the container element for smooth fade transitions and accessibility. */
  containerProps: {
    className: string;
    "aria-busy": boolean;
  };
}

export function useLoading({
  isLoading,
  delay = 200,
  minDuration = 500,
}: UseLoadingProps): UseLoadingResult {
  const [shouldRender, setShouldRender] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(false);

  const showStartTimeRef = React.useRef<number | null>(null);
  const delayTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const minDurationTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clean up all timers on unmount
  React.useEffect(() => {
    return () => {
      if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
      if (minDurationTimerRef.current) clearTimeout(minDurationTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    if (isLoading) {
      // Clear any active hold-duration timer if we re-enter loading
      if (minDurationTimerRef.current) {
        clearTimeout(minDurationTimerRef.current);
        minDurationTimerRef.current = null;
      }

      // If we are already rendering, make sure we are visible
      if (shouldRender) {
        setIsVisible(true);
        return;
      }

      // Start the deferred entry timer
      delayTimerRef.current = setTimeout(() => {
        setShouldRender(true);
        setIsVisible(true);
        showStartTimeRef.current = Date.now();
      }, delay);
    } else {
      // Clear any pending deferred entry timer
      if (delayTimerRef.current) {
        clearTimeout(delayTimerRef.current);
        delayTimerRef.current = null;
      }

      // If not currently rendering, nothing to tear down
      if (!shouldRender) {
        setIsVisible(false);
        return;
      }

      // Calculate how long the loader has been visible
      const elapsed = showStartTimeRef.current ? Date.now() - showStartTimeRef.current : 0;
      const remaining = minDuration - elapsed;

      const fadeOutAndUnmount = () => {
        setIsVisible(false);
        // Wait 150ms for CSS transition opacity to complete before unmounting
        setTimeout(() => {
          setShouldRender(false);
          showStartTimeRef.current = null;
        }, 150);
      };

      if (remaining > 0) {
        // Hold the loader until minDuration is satisfied
        minDurationTimerRef.current = setTimeout(() => {
          fadeOutAndUnmount();
        }, remaining);
      } else {
        // Satisfied, fade out immediately
        fadeOutAndUnmount();
      }
    }
  }, [isLoading, delay, minDuration, shouldRender]);

  return {
    shouldRender,
    isVisible,
    containerProps: {
      className: `transition-opacity duration-150 ease-in-out ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`,
      "aria-busy": isLoading,
    },
  };
}
