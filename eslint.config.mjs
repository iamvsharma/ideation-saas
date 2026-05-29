import nextConfig from "eslint-config-next/core-web-vitals";

export default [
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "system-ui/**",
      "coverage/**"
    ]
  },
  ...nextConfig,
  {
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/immutability": "off",
      "react-hooks/preserve-manual-memoization": "off",
      "react-hooks/static-components": "off",
      "react-hooks/refs": "off",
      "react-hooks/set-state-in-render": "off",
      "react/no-unescaped-entities": "off",
      "react-hooks/exhaustive-deps": "off",
      "jsx-a11y/role-supports-aria-props": "off",
      "jsx-a11y/role-has-required-aria-props": "off",
      "jsx-a11y/alt-text": "off",
      "@next/next/no-img-element": "off",
      "import/no-anonymous-default-export": "off"
    }
  },
  {
    files: ["src/modules/taxonomy-system/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          "patterns": [
            {
              "group": [
                "@/app/**",
                "@/modules/blog/**",
                "@/modules/auth/**",
                "@/modules/billing/**",
                "@/modules/database/**",
                "@/db/**",
                "../../blog/**",
                "../../auth/**",
                "../../billing/**",
                "../../db/**",
                "../../app/**"
              ],
              "message": "Architectural Boundary Violation: The sovereign taxonomy-system module must remain 100% pure. It is prohibited from importing database schemas, auth states, billing parameters, or feature-specific modules."
            }
          ]
        }
      ]
    }
  }
];