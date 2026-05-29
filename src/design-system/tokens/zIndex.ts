/**
 * Raw, primitive z-index tokens.
 * Stack layering levels.
 * Strictly primitive - contains no semantic component names (e.g., no "modal", no "tooltip").
 */
export const zIndex = {
  auto: 'auto',
  none: 0,
  10: 10,
  20: 20,
  30: 30,
  40: 40,
  50: 50,
  100: 100,
  999: 999,
  9999: 9999,
} as const;
