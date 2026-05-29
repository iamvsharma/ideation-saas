import { typography } from '../tokens/typography';

/**
 * Semantic Typography Tokens.
 * Intent-based abstractions representing font scale usage.
 * Maps sizes, weights, and heights to CSS variables.
 */
// export const semanticTypography = {
//   text: {
//     body: {
//       fontSize: 'var(--text-body-size)',
//       fontWeight: 'var(--text-body-weight)',
//       lineHeight: 'var(--text-body-line-height)',
//     },
//     caption: {
//       fontSize: 'var(--text-caption-size)',
//       fontWeight: 'var(--text-caption-weight)',
//       lineHeight: 'var(--text-caption-line-height)',
//     },
//     heading: {
//       fontSize: 'var(--text-heading-size)',
//       fontWeight: 'var(--text-heading-weight)',
//       lineHeight: 'var(--text-heading-line-height)',
//     },
//     label: {
//       fontSize: 'var(--text-label-size)',
//       fontWeight: 'var(--text-label-weight)',
//       lineHeight: 'var(--text-label-line-height)',
//     },
//     h1: {
//       fontSize: 'var(--text-h1-size)',
//       fontWeight: 'var(--text-h1-weight)',
//       lineHeight: 'var(--text-h1-line-height)',
//     },
//     h2: {
//       fontSize: 'var(--text-h2-size)',
//       fontWeight: 'var(--text-h2-weight)',
//       lineHeight: 'var(--text-h2-line-height)',
//     },
//     h3: {
//       fontSize: 'var(--text-h3-size)',
//       fontWeight: 'var(--text-h3-weight)',
//       lineHeight: 'var(--text-h3-line-height)',
//     },
//     h4: {
//       fontSize: 'var(--text-h4-size)',
//       fontWeight: 'var(--text-h4-weight)',
//       lineHeight: 'var(--text-h4-line-height)',
//     },
//     h5: {
//       fontSize: 'var(--text-h5-size)',
//       fontWeight: 'var(--text-h5-weight)',
//       lineHeight: 'var(--text-h5-line-height)',
//     },
//     h6: {
//       fontSize: 'var(--text-h6-size)',
//       fontWeight: 'var(--text-h6-weight)',
//       lineHeight: 'var(--text-h6-line-height)',
//     },
//   },
// } as const;

/**
 * Core mappings resolving to primitive token constants.
 */
export const typographyThemeMappings = {
  default: {
    '--text-body-size': typography.sizes['300'],
    '--text-body-weight': typography.weights.regular,
    '--text-body-line-height': typography.lineHeights.normal,

    '--text-caption-size': typography.sizes['100'],
    '--text-caption-weight': typography.weights.regular,
    '--text-caption-line-height': typography.lineHeights.tight,

    '--text-heading-size': typography.sizes['700'],
    '--text-heading-weight': typography.weights.semibold,
    '--text-heading-line-height': typography.lineHeights.tight,

    '--text-label-size': typography.sizes['200'],
    '--text-label-weight': typography.weights.medium,
    '--text-label-line-height': typography.lineHeights.none,

    // Fluid Scales for H1-H6 using CSS clamp() for responsive screens
    '--text-h1-size': `clamp(${typography.sizes['700']}, 4vw, ${typography.sizes['800']})`,
    '--text-h1-weight': typography.weights.semibold,
    '--text-h1-line-height': typography.lineHeights.tight,

    '--text-h2-size': `clamp(${typography.sizes['600']}, 3vw, ${typography.sizes['700']})`,
    '--text-h2-weight': typography.weights.semibold,
    '--text-h2-line-height': typography.lineHeights.tight,

    '--text-h3-size': `clamp(${typography.sizes['500']}, 2.5vw, ${typography.sizes['600']})`,
    '--text-h3-weight': typography.weights.semibold,
    '--text-h3-line-height': typography.lineHeights.tight,

    '--text-h4-size': typography.sizes['500'],
    '--text-h4-weight': typography.weights.medium,
    '--text-h4-line-height': typography.lineHeights.snug,

    '--text-h5-size': typography.sizes['400'],
    '--text-h5-weight': typography.weights.medium,
    '--text-h5-line-height': typography.lineHeights.snug,

    '--text-h6-size': typography.sizes['300'],
    '--text-h6-weight': typography.weights.medium,
    '--text-h6-line-height': typography.lineHeights.snug,
  },
} as const;

