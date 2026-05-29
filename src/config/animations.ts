/**
 * Global Animation Design Tokens
 * 
 * Standardized spring physics and transitions to ensure UI consistency 
 * across the entire SaaS platform.
 */

export const ANIMATION_VARIANTS = {
  FADE: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 },
  },
  
  /**
   * High-end Spring physics for interactive components (menus, cards)
   * Inspired by Linear/Apple design patterns.
   */
  SPRING_POP: {
    initial: { opacity: 0, scale: 0.9, y: 5 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9, y: 5 },
    transition: { type: "spring", stiffness: 400, damping: 28 },
  },
  
  /**
   * Lateral slide transitions for navigation actions
   */
  SLIDE_IN: {
    initial: { opacity: 0, x: 15 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 15 },
    transition: { type: "spring", stiffness: 350, damping: 30 },
  },
} as const;
