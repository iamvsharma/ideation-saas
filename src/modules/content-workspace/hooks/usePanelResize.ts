"use client";

import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Enterprise-grade panel resizing hook.
 * Handles mouse tracking, boundary constraints, and localStorage persistence.
 */
export function usePanelResize(
  side: "left" | "right",
  defaultWidth: number,
  minWidth: number,
  maxWidth: number
) {
  const [width, setWidth] = useState(defaultWidth);
  const [isResizing, setIsResizing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // Track width in ref to easily access latest value on mouseup
  const widthRef = useRef(defaultWidth);

  useEffect(() => {
    widthRef.current = width;
  }, [width]);

  // Restore from localStorage on mount
  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem(`workspace-${side}-width`);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed >= minWidth && parsed <= maxWidth) {
        setWidth(parsed);
      }
    }
  }, [side, minWidth, maxWidth]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  // Handle drag mechanics
  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      let newWidth = side === "left" ? e.clientX : window.innerWidth - e.clientX;
      
      // Enforce boundaries
      if (newWidth < minWidth) newWidth = minWidth;
      if (newWidth > maxWidth) newWidth = maxWidth;
      
      setWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
      // Persist to localStorage on drop
      localStorage.setItem(`workspace-${side}-width`, widthRef.current.toString());
    };

    // Attach listeners
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    
    // Prevent text selection glitching and enforce resize cursor globally during drag
    document.body.style.userSelect = "none";
    document.body.style.cursor = "col-resize";

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
  }, [isResizing, side, minWidth, maxWidth]);

  return {
    // Return defaultWidth on server to prevent SSR hydration mismatch
    width: isMounted ? width : defaultWidth,
    isResizing,
    handleMouseDown
  };
}
