export const baseTokens = {
  "color": {
    "slate": {
      50: "#f8f9fa",
      100: "#f1f3f6",
      200: "#e2e6ea",
      300: "#d1d7de",
      400: "#a0aab6",
      500: "#717e8d",
      600: "#525e6c",
      700: "#3f4955",
      800: "#282e37",
      900: "#161a20",
      950: "#0c0e12"
    },
    "blue": {
      50: "#f0f3ff",
      100: "#e0e5ff",
      200: "#c7d0ff",
      300: "#a8b4ff",
      400: "#8593ff",
      500: "#635bff",
      600: "#4b44e0",
      700: "#3830c2",
      800: "#26208a",
      900: "#17135c",
      950: "#0b0930"
    },
    "green": {
      50: "#ecfdf5",
      100: "#d1fae5",
      200: "#a7f3d0",
      300: "#6ee7b7",
      400: "#34d399",
      500: "#10b981",
      600: "#059669",
      700: "#047857",
      800: "#065f46",
      900: "#064e3b",
      950: "#022c22"
    },
    "red": {
      50: "#fff1f3",
      100: "#ffe4e8",
      200: "#fecdd6",
      300: "#fda4b4",
      400: "#fb718a",
      500: "#f43f6c",
      600: "#e11d59",
      700: "#be124c",
      800: "#9f1244",
      900: "#88133f",
      950: "#4c0522"
    },
    "yellow": {
      50: "#fdfaf2",
      100: "#fbf0d5",
      200: "#f7dfab",
      300: "#f2c572",
      400: "#ebaa3c",
      500: "#d97706",
      600: "#b45309",
      700: "#78350f",
      800: "#5d230d",
      900: "#45180c",
      950: "#270d07"
    }
  },
  "spacing": {
    0: "0px",
    1: "0.25rem",
    2: "0.5rem",
    3: "0.75rem",
    4: "1rem",
    5: "1.25rem",
    6: "1.5rem",
    8: "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem",
    20: "5rem",
    24: "6rem",
    32: "8rem",
    0.5: "0.125rem",
    1.5: "0.375rem",
    2.5: "0.625rem"
  },
  "typography": {
    "fontFamily": {
      "sans": "\"Inter\", system-ui, -apple-system, sans-serif",
      "mono": "\"Fira Code\", \"JetBrains Mono\", monospace"
    },
    "fontSize": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "xxl": "1.5rem",
      "xxxl": "1.875rem"
    },
    "fontWeight": {
      "regular": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    },
    "lineHeight": {
      "none": "1",
      "tight": "1.25",
      "normal": "1.5",
      "relaxed": "1.625"
    }
  },
  "radius": {
    "none": "0px",
    "sm": "0.25rem",
    "md": "0.375rem",
    "lg": "0.5rem",
    "xl": "0.75rem",
    "full": "9999px"
  },
  "shadow": {
    "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    "inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)"
  },
  "motion": {
    "duration": {
      "fast": "100ms",
      "normal": "200ms",
      "slow": "300ms"
    },
    "ease": {
      "out": "cubic-bezier(0.16, 1, 0.3, 1)",
      "inOut": "cubic-bezier(0.4, 0, 0.2, 1)"
    }
  }
} as const;
