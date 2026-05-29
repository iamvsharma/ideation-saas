/**
 * Raw, primitive sizing tokens.
 * Platform-agnostic layout and component dimension boundaries.
 * Strictly primitive - contains no semantic component names (e.g., no "sidebar", no "header").
 */
export const sizing = {
  width: {
    '3xs': '12rem',  // 192px
    '2xs': '16rem',  // 256px
    'xs': '20rem',   // 320px
    'sm': '24rem',   // 384px
    'md': '28rem',   // 448px
    'lg': '32rem',   // 512px
    'xl': '36rem',   // 576px
    '2xl': '42rem', // 672px
    '3xl': '48rem', // 768px
    '4xl': '56rem', // 896px
    '5xl': '64rem', // 1024px
    '6xl': '72rem', // 1152px
    '7xl': '80rem', // 1280px
  },
  height: {
    'xs': '4rem',    // 64px
    'sm': '8rem',    // 128px
    'md': '12rem',   // 192px
    'lg': '16rem',   // 256px
    'xl': '20rem',   // 320px
  },
} as const;
