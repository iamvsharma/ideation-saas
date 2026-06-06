import { motion } from '../tokens/motion';

/**
 * Semantic Motion & Timing Tokens.
 * Intent-based transition triggers mapped to dynamic CSS variables.
 */
export const semanticMotion = {
  motion: {
    fast: 'var(--motion-fast)',
    normal: 'var(--motion-normal)',
    slow: 'var(--motion-slow)',
  },
} as const;

/**
 * Maps semantic timing variables to primitive transition parameters.
 */
export const motionThemeMappings = {
  default: {
    '--motion-fast': motion.duration[100],
    '--motion-normal': motion.duration[300],
    '--motion-slow': motion.duration[500],
  },
} as const;
