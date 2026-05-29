import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { semanticThemeMappings } from '../semantic/index.js';

// ES Module dirname resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const variablesPath = path.resolve(__dirname, '../semantic/variables.css');

const generateCss = () => {
  let css = `/**
 * AUTO-GENERATED CSS DESIGN TOKENS.
 * DO NOT EDIT DIRECTLY. Derived from src/design-system/tokens/ and src/design-system/semantic/
 */

:root {
`;

  // Write light mode variables
  const light = semanticThemeMappings.light;
  for (const [key, value] of Object.entries(light)) {
    css += `  ${key}: ${value};\n`;
  }

  css += `}

[data-theme="dark"] {
`;

  // Write dark mode variables
  const dark = semanticThemeMappings.dark;
  for (const [key, value] of Object.entries(dark)) {
    css += `  ${key}: ${value};\n`;
  }

  css += `}

@import "../themes/brand-a.css";
@import "../themes/brand-b.css";
`;

  fs.writeFileSync(variablesPath, css);
  console.log(`Successfully compiled design system tokens to: ${variablesPath}`);
};

generateCss();
