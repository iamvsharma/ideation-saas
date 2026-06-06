import * as fs from "fs";
import * as path from "path";

/**
 * Figma Token Import Pipeline (DesignOps)
 * 
 * This script imports a W3C DTCG-compliant JSON token file (typically pushed by 
 * Figma via Tokens Studio) and outputs a clean, typed TypeScript representation (`base.ts`).
 */

interface W3CToken {
  $value: string | number;
  $type: string;
}

interface TokenGroup {
  [key: string]: W3CToken | TokenGroup;
}

// Check if a node is a leaf token
function isToken(node: any): node is W3CToken {
  return node && typeof node === "object" && "$value" in node;
}

// Recursively parse W3C token node into a clean raw JS object
function parseTokenNode(node: any): any {
  if (isToken(node)) {
    return node.$value;
  }
  
  if (node && typeof node === "object") {
    const result: any = {};
    for (const [key, val] of Object.entries(node)) {
      result[key] = parseTokenNode(val);
    }
    return result;
  }
  
  return node;
}

function importTokens() {
  const figmaJsonPath = path.resolve(import.meta.dirname, "../figma/tokens.json");
  const outputPath = path.resolve(import.meta.dirname, "../src/base.ts");

  if (!fs.existsSync(figmaJsonPath)) {
    console.warn(`\x1b[33mWarning: Figma tokens source file not found at ${figmaJsonPath}\x1b[0m`);
    console.warn(`Creating a mock figma/tokens.json file to demonstrate pipeline capability.`);
    
    // Create the directory if missing
    fs.mkdirSync(path.dirname(figmaJsonPath), { recursive: true });
    
    // Write a sample matching base.ts for preview/demonstration
    const sampleJson = {
      sys: {
        ref: {
          color: {
            slate: {
              "50": { "$value": "#f8f9fa", "$type": "color" },
              "100": { "$value": "#f1f3f6", "$type": "color" },
              "200": { "$value": "#e2e6ea", "$type": "color" },
              "300": { "$value": "#d1d7de", "$type": "color" },
              "400": { "$value": "#a0aab6", "$type": "color" },
              "500": { "$value": "#717e8d", "$type": "color" },
              "600": { "$value": "#525e6c", "$type": "color" },
              "700": { "$value": "#3f4955", "$type": "color" },
              "800": { "$value": "#282e37", "$type": "color" },
              "900": { "$value": "#161a20", "$type": "color" },
              "950": { "$value": "#0c0e12", "$type": "color" }
            },
            blue: {
              "50": { "$value": "#f0f3ff", "$type": "color" },
              "100": { "$value": "#e0e5ff", "$type": "color" },
              "200": { "$value": "#c7d0ff", "$type": "color" },
              "300": { "$value": "#a8b4ff", "$type": "color" },
              "400": { "$value": "#8593ff", "$type": "color" },
              "500": { "$value": "#635bff", "$type": "color" },
              "600": { "$value": "#4b44e0", "$type": "color" },
              "700": { "$value": "#3830c2", "$type": "color" },
              "800": { "$value": "#26208a", "$type": "color" },
              "900": { "$value": "#17135c", "$type": "color" },
              "950": { "$value": "#0b0930", "$type": "color" }
            },
            green: {
              "50": { "$value": "#ecfdf5", "$type": "color" },
              "100": { "$value": "#d1fae5", "$type": "color" },
              "200": { "$value": "#a7f3d0", "$type": "color" },
              "300": { "$value": "#6ee7b7", "$type": "color" },
              "400": { "$value": "#34d399", "$type": "color" },
              "500": { "$value": "#10b981", "$type": "color" },
              "600": { "$value": "#059669", "$type": "color" },
              "700": { "$value": "#047857", "$type": "color" },
              "800": { "$value": "#065f46", "$type": "color" },
              "900": { "$value": "#064e3b", "$type": "color" },
              "950": { "$value": "#022c22", "$type": "color" }
            },
            red: {
              "50": { "$value": "#fff1f3", "$type": "color" },
              "100": { "$value": "#ffe4e8", "$type": "color" },
              "200": { "$value": "#fecdd6", "$type": "color" },
              "300": { "$value": "#fda4b4", "$type": "color" },
              "400": { "$value": "#fb718a", "$type": "color" },
              "500": { "$value": "#f43f6c", "$type": "color" },
              "600": { "$value": "#e11d59", "$type": "color" },
              "700": { "$value": "#be124c", "$type": "color" },
              "800": { "$value": "#9f1244", "$type": "color" },
              "900": { "$value": "#88133f", "$type": "color" },
              "950": { "$value": "#4c0522", "$type": "color" }
            },
            yellow: {
              "50": { "$value": "#fdfaf2", "$type": "color" },
              "100": { "$value": "#fbf0d5", "$type": "color" },
              "200": { "$value": "#f7dfab", "$type": "color" },
              "300": { "$value": "#f2c572", "$type": "color" },
              "400": { "$value": "#ebaa3c", "$type": "color" },
              "500": { "$value": "#d97706", "$type": "color" },
              "600": { "$value": "#b45309", "$type": "color" },
              "700": { "$value": "#78350f", "$type": "color" },
              "800": { "$value": "#5d230d", "$type": "color" },
              "900": { "$value": "#45180c", "$type": "color" },
              "950": { "$value": "#270d07", "$type": "color" }
            }
          },
          space: {
            "0": { "$value": "0px", "$type": "dimension" },
            "0-5": { "$value": "0.125rem", "$type": "dimension" },
            "1": { "$value": "0.25rem", "$type": "dimension" },
            "1-5": { "$value": "0.375rem", "$type": "dimension" },
            "2": { "$value": "0.5rem", "$type": "dimension" },
            "2-5": { "$value": "0.625rem", "$type": "dimension" },
            "3": { "$value": "0.75rem", "$type": "dimension" },
            "4": { "$value": "1rem", "$type": "dimension" },
            "5": { "$value": "1.25rem", "$type": "dimension" },
            "6": { "$value": "1.5rem", "$type": "dimension" },
            "8": { "$value": "2rem", "$type": "dimension" },
            "10": { "$value": "2.5rem", "$type": "dimension" },
            "12": { "$value": "3rem", "$type": "dimension" },
            "16": { "$value": "4rem", "$type": "dimension" },
            "20": { "$value": "5rem", "$type": "dimension" },
            "24": { "$value": "6rem", "$type": "dimension" },
            "32": { "$value": "8rem", "$type": "dimension" }
          },
          typography: {
            fontFamily: {
              sans: { "$value": "\"Inter\", system-ui, -apple-system, sans-serif", "$type": "fontFamily" },
              mono: { "$value": "\"Fira Code\", \"JetBrains Mono\", monospace", "$type": "fontFamily" }
            },
            fontSize: {
              xs: { "$value": "0.75rem", "$type": "dimension" },
              sm: { "$value": "0.875rem", "$type": "dimension" },
              base: { "$value": "1rem", "$type": "dimension" },
              lg: { "$value": "1.125rem", "$type": "dimension" },
              xl: { "$value": "1.25rem", "$type": "dimension" },
              xxl: { "$value": "1.5rem", "$type": "dimension" },
              xxxl: { "$value": "1.875rem", "$type": "dimension" }
            },
            fontWeight: {
              regular: { "$value": "400", "$type": "fontWeight" },
              medium: { "$value": "500", "$type": "fontWeight" },
              semibold: { "$value": "600", "$type": "fontWeight" },
              bold: { "$value": "700", "$type": "fontWeight" }
            },
            lineHeight: {
              none: { "$value": "1", "$type": "number" },
              tight: { "$value": "1.25", "$type": "number" },
              normal: { "$value": "1.5", "$type": "number" },
              relaxed: { "$value": "1.625", "$type": "number" }
            }
          },
          radius: {
            none: { "$value": "0px", "$type": "dimension" },
            sm: { "$value": "0.25rem", "$type": "dimension" },
            md: { "$value": "0.375rem", "$type": "dimension" },
            lg: { "$value": "0.5rem", "$type": "dimension" },
            xl: { "$value": "0.75rem", "$type": "dimension" },
            full: { "$value": "9999px", "$type": "dimension" }
          },
          shadow: {
            sm: { "$value": "0 1px 2px 0 rgba(0, 0, 0, 0.05)", "$type": "shadow" },
            md: { "$value": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)", "$type": "shadow" },
            lg: { "$value": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)", "$type": "shadow" },
            inner: { "$value": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)", "$type": "shadow" }
          },
          motion: {
            duration: {
              fast: { "$value": "100ms", "$type": "duration" },
              normal: { "$value": "200ms", "$type": "duration" },
              slow: { "$value": "300ms", "$type": "duration" }
            },
            ease: {
              out: { "$value": "cubic-bezier(0.16, 1, 0.3, 1)", "$type": "cubicBezier" },
              inOut: { "$value": "cubic-bezier(0.4, 0, 0.2, 1)", "$type": "cubicBezier" }
            }
          }
        }
      }
    };
    fs.writeFileSync(figmaJsonPath, JSON.stringify(sampleJson, null, 2), "utf-8");
  }

  const rawData = fs.readFileSync(figmaJsonPath, "utf-8");
  const figmaTokens = JSON.parse(rawData);

  // Extract reference tokens from W3C structure
  const refTokensNode = figmaTokens.sys?.ref;
  if (!refTokensNode) {
    console.error("Error: Could not find system reference node 'sys.ref' in Figma tokens JSON");
    process.exit(1);
  }

  // Parse nodes
  const rawColors = parseTokenNode(refTokensNode.color);
  const rawSpace = parseTokenNode(refTokensNode.space);
  const rawTypography = parseTokenNode(refTokensNode.typography);
  const rawRadius = parseTokenNode(refTokensNode.radius);
  const rawShadow = parseTokenNode(refTokensNode.shadow);
  const rawMotion = parseTokenNode(refTokensNode.motion);

  // Remap spacing scale keys (from dash "0-5" back to numeric float key "0.5")
  const spacing: any = {};
  for (const [key, val] of Object.entries(rawSpace)) {
    const numericKey = key.replace("-", ".");
    spacing[numericKey] = val;
  }

  // Formulate the baseTokens object structure
  const baseTokensObject = {
    color: rawColors,
    spacing: spacing,
    typography: rawTypography,
    radius: rawRadius,
    shadow: rawShadow,
    motion: rawMotion
  };

  // Convert spacing keys back to numeric floats in string output to maintain identical format
  // Note: Object keys that contain '.' can be kept as keys in base.ts
  const outputString = `export const baseTokens = ${JSON.stringify(baseTokensObject, null, 2)} as const;\n`;

  // Apply visual adjustments to the output formatting to match base.ts style
  // e.g. turning "0.5": "0.125rem" into 0.5: "0.125rem" (optional, but keep it clean)
  let formattedOutput = outputString;
  
  // Clean double quotes from numeric float keys in spacing/keys to match base.ts
  formattedOutput = formattedOutput.replace(/"(\d+(?:\.\d+)?)"\:/g, "$1:");

  fs.writeFileSync(outputPath, formattedOutput, "utf-8");
  console.log(`\x1b[32mSuccessfully imported Figma tokens and updated ${outputPath}\x1b[0m`);
}

importTokens();
