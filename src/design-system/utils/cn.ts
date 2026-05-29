import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Enterprise utility to merge tailwind classes safely and prevent conflict resolutions.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
