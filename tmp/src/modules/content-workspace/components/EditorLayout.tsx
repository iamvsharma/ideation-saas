"use client";

import React, { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { useResponsiveLayout } from "../hooks/useResponsiveLayout";
import { usePanelResize } from "../hooks/usePanelResize";

// --- Types ---

export interface EditorLayoutProps {
  /** The content to display in the left sidebar */
  leftSidebar?: ReactNode;
  
  /** The main editor content to display in the center */
  editor: ReactNode;
  
  /** The content to display in the right sidebar */
  rightSidebar?: ReactNode;
  
  /** Controls the visibility of the left sidebar */
  leftOpen?: boolean;
  
  /** Controls the visibility of the right sidebar */
  rightOpen?: boolean;
  
  /** Additional CSS classes for the root container */
  className?: string;
  
  /** Internal wrapper class for the main editor canvas */
  editorWrapperClassName?: string;

  /** Accessible label for the left sidebar */
  leftSidebarAriaLabel?: string;

  /** Accessible label for the right sidebar */
  rightSidebarAriaLabel?: string;
  
  /** Accessible label for the editor canvas */
  editorAriaLabel?: string;
}

interface SidebarPaneProps {
  open: boolean;
  width: string;
  ariaLabel: string;
  children: ReactNode;
  side: "left" | "right";
}

// --- Sub-Components ---

/**
 * Reusable Sidebar Pane component.
 * Uses Tailwind media queries (max-md:hidden) to sync with CSS Grid overrides.
 */
function SidebarPane({
  open,
  width,
  ariaLabel,
  children,
  side
}: SidebarPaneProps) {
  return (
    <aside
      className={cn(
        "h-full overflow-hidden transition-opacity duration-200 ease-in-out transform-gpu",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        "max-md:hidden"
      )}
      aria-hidden={!open}
      aria-label={ariaLabel}
      data-state={open ? "open" : "closed"}
      inert={!open ? true : undefined}
    >
      {/* Scroll Isolation & A11y Zone */}
      <div 
        style={{ width }} 
        className="h-full overflow-y-auto overscroll-contain scroll-smooth outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset"
        tabIndex={0}
        role="region"
        aria-label={`${ariaLabel} scrollable region`}
      >
        {children}
      </div>
    </aside>
  );
}

// --- Main Layout ---

/**
 * PRODUCTION-GRADE ACCESSIBLE EDITOR LAYOUT
 * Combines CSS Grid transitions with JS state-driven breakpoints,
 * robust focus management, dynamic panel resizing, and screen-reader announcements.
 */
export function EditorLayout({
  leftSidebar,
  editor,
  rightSidebar,
  leftOpen = true,
  rightOpen = true,
  className,
  editorWrapperClassName,
  leftSidebarAriaLabel = "Content outline",
  rightSidebarAriaLabel = "Content tools panel",
  editorAriaLabel = "Editor content",
}: EditorLayoutProps) {
  
  const { isMobile, isTablet } = useResponsiveLayout();

  // Resize Hooks (with persistence and boundaries)
  const leftResize = usePanelResize("left", 260, 180, 400);
  const rightResize = usePanelResize("right", 320, 240, 500);

  // STATE-DRIVEN RESPONSIVENESS
  const effectiveLeftOpen = isMobile || isTablet ? false : leftOpen;
  const effectiveRightOpen = isMobile ? false : rightOpen;

  // Grid column calculations
  const leftCol = leftSidebar ? (effectiveLeftOpen ? `${leftResize.width}px` : "0px") : "";
  const rightCol = rightSidebar ? (effectiveRightOpen ? `${rightResize.width}px` : "0px") : "";
  const gridTemplateColumns = [leftCol, "1fr", rightCol].filter(Boolean).join(" ");

  // Prevent transition lag during active drag
  const isDragging = leftResize.isResizing || rightResize.isResizing;

  // ACCESSIBILITY: Focus Management & SR Announcements
  const editorRef = useRef<HTMLDivElement>(null);
  const prevLeft = useRef(effectiveLeftOpen);
  const prevRight = useRef(effectiveRightOpen);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    let newAnnouncement = "";
    let shouldFocusEditor = false;

    // Detect Left Sidebar Collapse/Expand
    if (prevLeft.current && !effectiveLeftOpen) {
      newAnnouncement = "Left panel collapsed";
      shouldFocusEditor = true;
    } else if (!prevLeft.current && effectiveLeftOpen) {
      newAnnouncement = "Left panel expanded";
    }

    // Detect Right Sidebar Collapse/Expand
    if (prevRight.current && !effectiveRightOpen) {
      newAnnouncement = newAnnouncement ? newAnnouncement + ", Right panel collapsed" : "Right panel collapsed";
      shouldFocusEditor = true;
    } else if (!prevRight.current && effectiveRightOpen) {
      newAnnouncement = newAnnouncement ? newAnnouncement + ", Right panel expanded" : "Right panel expanded";
    }

    if (newAnnouncement) {
      setAnnouncement(newAnnouncement);
    }

    // Auto-focus editor if a panel collapses to prevent focus loss
    if (shouldFocusEditor && editorRef.current) {
      // Small timeout to allow transition to start/DOM to settle before shifting focus
      setTimeout(() => editorRef.current?.focus(), 50);
    }

    prevLeft.current = effectiveLeftOpen;
    prevRight.current = effectiveRightOpen;
  }, [effectiveLeftOpen, effectiveRightOpen]);

  return (
    <div
      className={cn(
        "grid h-dvh w-full overflow-hidden relative",
        "max-md:!grid-cols-1", 
        className
      )}
      style={{
        gridTemplateColumns,
        // Disable transitions during drag for 1:1 mouse tracking
        transition: isDragging ? "none" : "grid-template-columns 0.2s ease"
      }}
    >
      {/* SR Announcements */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      {/* Left Sidebar */}
      {leftSidebar && (
        <SidebarPane
          open={effectiveLeftOpen}
          width={`${leftResize.width}px`}
          ariaLabel={leftSidebarAriaLabel}
          side="left"
        >
          {leftSidebar}
        </SidebarPane>
      )}

      {/* Left Resize Handle */}
      {leftSidebar && effectiveLeftOpen && !isMobile && (
        <div 
          role="separator"
          aria-orientation="vertical"
          className={cn(
            "absolute top-0 bottom-0 w-2 cursor-col-resize z-50 transform -translate-x-1/2 transition-colors",
            leftResize.isResizing ? "bg-indigo-500" : "hover:bg-indigo-500/30"
          )}
          style={{ left: `${leftResize.width}px` }}
          onMouseDown={leftResize.handleMouseDown}
        />
      )}

      {/* Main Editor Canvas */}
      <main 
        className={cn(
          "flex flex-col h-full overflow-hidden relative z-0 min-w-0",
          editorWrapperClassName
        )}
        aria-label={editorAriaLabel}
      >
        {/* Scroll Isolation & A11y Zone for Editor Canvas */}
        <div 
          ref={editorRef}
          className="flex-1 h-full w-full overflow-y-auto overscroll-contain scroll-smooth outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-inset"
          tabIndex={0}
          role="region"
          aria-label={`${editorAriaLabel} scrollable region`}
        >
          {editor}
        </div>
      </main>

      {/* Right Resize Handle */}
      {rightSidebar && effectiveRightOpen && !isMobile && (
        <div 
          role="separator"
          aria-orientation="vertical"
          className={cn(
            "absolute top-0 bottom-0 w-2 cursor-col-resize z-50 transform translate-x-1/2 transition-colors",
            rightResize.isResizing ? "bg-indigo-500" : "hover:bg-indigo-500/30"
          )}
          style={{ right: `${rightResize.width}px` }}
          onMouseDown={rightResize.handleMouseDown}
        />
      )}

      {/* Right Sidebar */}
      {rightSidebar && (
        <SidebarPane
          open={effectiveRightOpen}
          width={`${rightResize.width}px`}
          ariaLabel={rightSidebarAriaLabel}
          side="right"
        >
          {rightSidebar}
        </SidebarPane>
      )}
    </div>
  );
}

