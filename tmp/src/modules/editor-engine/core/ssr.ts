/**
 * Server-Side Rendering (SSR) safety utilities.
 * Ensures DOM-reliant dependencies (like TipTap) do not execute in server contexts.
 */

export const isBrowser = (): boolean => {
  return typeof window !== "undefined" && typeof document !== "undefined";
};

/**
 * Executes a function only in a browser context.
 * Returns null or fallback if running on the server.
 */
export function runInBrowser<T>(fn: () => T, fallback?: T): T | undefined {
  if (isBrowser()) {
    try {
      return fn();
    } catch (error) {
      console.error("Failed to execute code in browser context:", error);
      return fallback;
    }
  }
  return fallback;
}
