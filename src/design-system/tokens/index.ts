import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';
import { sizing } from './sizing';
import { border } from './border';
import { shadow } from './shadow';
import { zIndex } from './zIndex';
import { motion } from './motion';
import { breakpoints } from './breakpoints';

/**
 * Unified Primitive Design Tokens Object.
 * Strictly primitive raw values decoupled from UI and context semantics.
 * Ready for cross-platform exports (Web CSS variables, iOS Swift, Android Compose).
 */
export const tokens = {
  colors,
  typography,
  spacing,
  sizing,
  border,
  shadow,
  zIndex,
  motion,
  breakpoints,
} as const;

export type Tokens = typeof tokens;

export {
  colors,
  typography,
  spacing,
  sizing,
  border,
  shadow,
  zIndex,
  motion,
  breakpoints,
};
