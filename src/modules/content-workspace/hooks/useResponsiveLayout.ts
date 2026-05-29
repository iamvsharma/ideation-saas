"use client";

import { useState, useEffect } from "react";

interface ResponsiveState {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

/**
 * Debounce utility function
 */
function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Hook to determine the current responsive breakpoint.
 * Uses a debounced resize listener to avoid re-render storms.
 * 
 * Breakpoints:
 * - Desktop: >= 1024px
 * - Tablet: 768px - 1023px
 * - Mobile: < 768px
 */
export function useResponsiveLayout(): ResponsiveState {
  const [state, setState] = useState<ResponsiveState>({
    isMobile: false,
    isTablet: false,
    isDesktop: true, // Default for SSR
  });

  useEffect(() => {
    // Only run on client
    if (typeof window === "undefined") return;

    const handleResize = debounce(() => {
      const width = window.innerWidth;
      setState({
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        isDesktop: width >= 1024,
      });
    }, 150); // 150ms debounce for performance

    // Initial check
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return state;
}
