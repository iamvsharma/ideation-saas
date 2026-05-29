"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Hook to manage Focus Mode (Distraction-Free Writing).
 * Automatically collapses both sidebars and handles the Cmd/Ctrl + Shift + F shortcut.
 */
export function useFocusMode(
  initialLeftOpen: boolean = true,
  initialRightOpen: boolean = true
) {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [leftOpen, setLeftOpen] = useState(initialLeftOpen);
  const [rightOpen, setRightOpen] = useState(initialRightOpen);

  // Store the user's layout preferences before entering focus mode so we can restore them later
  const [preFocusState, setPreFocusState] = useState({ left: initialLeftOpen, right: initialRightOpen });

  const toggleFocusMode = useCallback(() => {
    setIsFocusMode((prev) => {
      const next = !prev;
      if (next) {
        // Entering focus mode: save current state, then forcefully collapse both
        setPreFocusState({ left: leftOpen, right: rightOpen });
        setLeftOpen(false);
        setRightOpen(false);
      } else {
        // Exiting focus mode: instantly restore the user's previous layout
        setLeftOpen(preFocusState.left);
        setRightOpen(preFocusState.right);
      }
      return next;
    });
  }, [leftOpen, rightOpen, preFocusState]);

  // Safe manual toggle for Left Sidebar that automatically breaks out of Focus Mode
  const toggleLeftSidebar = useCallback(() => {
    setLeftOpen((prev) => !prev);
    if (isFocusMode) setIsFocusMode(false);
  }, [isFocusMode]);

  // Safe manual toggle for Right Sidebar that automatically breaks out of Focus Mode
  const toggleRightSidebar = useCallback(() => {
    setRightOpen((prev) => !prev);
    if (isFocusMode) setIsFocusMode(false);
  }, [isFocusMode]);

  // Keyboard Handler for Cmd/Ctrl + Shift + F
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "f") {
        e.preventDefault(); // Intercept browser's native find/fullscreen
        toggleFocusMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleFocusMode]);

  return {
    isFocusMode,
    toggleFocusMode,
    // Provide safe toggles for UI buttons
    leftOpen,
    toggleLeftSidebar,
    setLeftOpen,
    rightOpen,
    toggleRightSidebar,
    setRightOpen,
  };
}
