/**
 * Raw, primitive border tokens.
 * Radius scale and thickness width options.
 * Strictly primitive - contains no semantic mapping.
 */
export const border = {
  radius: {
    none: '0px',
    xs: '2px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    '3xl': '32px',
    full: '9999px',
  },
  width: {
    none: '0px',
    xs: '1px',
    sm: '2px',
    md: '4px',
    lg: '8px',
  },
} as const;
