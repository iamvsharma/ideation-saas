import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility to merge Tailwind classes safely within the module
 * to keep it independent of app-specific paths.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
