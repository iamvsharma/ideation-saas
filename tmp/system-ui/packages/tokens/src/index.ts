export const colors = {
  brandPrimary: "var(--sys-sem-color-brand-primary)",
  brandPrimaryHover: "var(--sys-sem-color-brand-primary-hover)",
  brandPrimaryActive: "var(--sys-sem-color-brand-primary-active)",
  bgPrimary: "var(--sys-sem-color-bg-primary)",
  bgSecondary: "var(--sys-sem-color-bg-secondary)",
  bgTertiary: "var(--sys-sem-color-bg-tertiary)",
  textPrimary: "var(--sys-sem-color-text-primary)",
  textMuted: "var(--sys-sem-color-text-muted)",
  textInverse: "var(--sys-sem-color-text-inverse)",
  textOnSolid: "var(--sys-sem-color-text-on-solid)",
  borderPrimary: "var(--sys-sem-color-border-primary)",
  borderMuted: "var(--sys-sem-color-border-muted)",
  success: "var(--sys-sem-color-success)",
  successHover: "var(--sys-sem-color-success-hover)",
  danger: "var(--sys-sem-color-danger)",
  dangerHover: "var(--sys-sem-color-danger-hover)",
  warning: "var(--sys-sem-color-warning)",
  warningHover: "var(--sys-sem-color-warning-hover)",
} as const;

export const spacing = {
  space0_5: "var(--sys-ref-space-0-5)",
  space1: "var(--sys-ref-space-1)",
  space1_5: "var(--sys-ref-space-1-5)",
  space2: "var(--sys-ref-space-2)",
  space2_5: "var(--sys-ref-space-2-5)",
  space3: "var(--sys-ref-space-3)",
  space4: "var(--sys-ref-space-4)",
  space5: "var(--sys-ref-space-5)",
  space6: "var(--sys-ref-space-6)",
  space8: "var(--sys-ref-space-8)",
  space10: "var(--sys-ref-space-10)",
  space12: "var(--sys-ref-space-12)",
  space16: "var(--sys-ref-space-16)",
  space20: "var(--sys-ref-space-20)",
  space24: "var(--sys-ref-space-24)",
  space32: "var(--sys-ref-space-32)",
  gutter: "var(--sys-sem-space-gutter)",
  panel: "var(--sys-sem-space-panel)",
  item: "var(--sys-sem-space-item-gap)",
} as const;

export const radius = {
  sm: "var(--sys-sem-radius-control-sm)",
  md: "var(--sys-sem-radius-control)",
  lg: "var(--sys-sem-radius-surface)",
  full: "var(--sys-sem-radius-full)",
} as const;

export const fonts = {
  sans: "var(--sys-sem-font-body)",
  mono: "var(--sys-sem-font-mono)",
} as const;

export const fontSizes = {
  xs: "var(--sys-sem-font-size-xs)",
  sm: "var(--sys-sem-font-size-sm)",
  base: "var(--sys-sem-font-size-base)",
  lg: "var(--sys-sem-font-size-lg)",
  xl: "var(--sys-sem-font-size-xl)",
  xxl: "var(--sys-sem-font-size-2xl)",
  xxxl: "var(--sys-sem-font-size-3xl)",
} as const;

export const fontWeights = {
  regular: "var(--sys-sem-font-weight-regular)",
  medium: "var(--sys-sem-font-weight-medium)",
  semibold: "var(--sys-sem-font-weight-semibold)",
  bold: "var(--sys-sem-font-weight-bold)",
} as const;

export const lineHeights = {
  tight: "var(--sys-sem-font-lineheight-tight)",
  normal: "var(--sys-sem-font-lineheight-normal)",
  relaxed: "var(--sys-sem-font-lineheight-relaxed)",
} as const;

export const shadows = {
  sm: "var(--sys-sem-shadow-sm)",
  md: "var(--sys-sem-shadow-card)",
  lg: "var(--sys-sem-shadow-flyout)",
  inner: "var(--sys-sem-shadow-inner)",
} as const;

export const motion = {
  durationFast: "var(--sys-sem-motion-duration-interaction)",
  durationNormal: "var(--sys-sem-motion-duration-normal)",
  durationSlow: "var(--sys-sem-motion-duration-slow)",
  easeOut: "var(--sys-sem-motion-ease-interaction)",
  easeInOut: "var(--sys-sem-motion-ease-in-out)",
} as const;

export { baseTokens } from "./base";