import { useRef, useEffect, useCallback } from "react";

/**
 * Pure, reusable debounce utility.
 * Resets the active timer on new calls and executes the target callback only after the delay.
 */
export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (...args: Parameters<T>) {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

/**
 * High-performance React hook that returns a 100% stable debounced callback reference.
 * 
 * Complies with Next.js Best Practices:
 * 1. Uses useRef to persist the timer ID across renders, avoiding memory leaks.
 * 2. Uses a dynamic callback ref to ensure the debounced handler always calls the latest component logic without recreating the debounced wrapper.
 * 3. Safely clears all pending timers on component unmount to prevent state changes on unmounted components.
 */
export function useDebouncedCallback<T extends (...args: any[]) => void>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const callbackRef = useRef<T>(callback);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync the latest callback pointer on every render without changing the wrapper signature
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Teardown pending timers on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return useCallback(
    (...args: Parameters<T>) => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    },
    [delay]
  );
}
