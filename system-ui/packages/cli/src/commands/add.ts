import fs from "fs";
import path from "path";
import pc from "picocolors";

interface SystemUiConfig {
  framework: "nextjs" | "vite";
  styleType: string;
  paths: {
    components: string;
    globalCss: string;
  };
}

function extractExternalDependencies(fileContent: string): string[] {
  const importRegex = /import\s+.*?\s+from\s+["']([^"']+)["']/g;
  const deps: string[] = [];
  let match;
  while ((match = importRegex.exec(fileContent)) !== null) {
    const importPath = match[1];
    // Filter out relative imports, alias imports, and @system internal imports
    if (
      !importPath.startsWith(".") &&
      !importPath.startsWith("/") &&
      !importPath.startsWith("@/") &&
      !importPath.startsWith("@system/") &&
      importPath !== "react" &&
      importPath !== "react-dom"
    ) {
      deps.push(importPath);
    }
  }
  return [...new Set(deps)];
}

export async function addCommand(componentName: string) {
  if (!componentName) {
    console.error(pc.red("❌ Component name is required. E.g. add button"));
    process.exit(1);
  }

  const cwd = process.cwd();
  const configPath = path.join(cwd, "system-ui.json");

  if (!fs.existsSync(configPath)) {
    console.error(pc.red("❌ system-ui.json not found."));
    console.error(pc.yellow("Please run 'init' first to configure your workspace."));
    process.exit(1);
  }

  let config: SystemUiConfig;
  try {
    config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
  } catch (error) {
    console.error(pc.red("❌ Failed to parse system-ui.json."));
    process.exit(1);
  }

  // Resolve template path
  // When running compiled dist/index.js, __dirname is packages/cli/dist
  // Templates are located in packages/cli/templates
  const templatesDir = path.join(__dirname, "..", "templates");
  
  // Support both .tsx and .ts types
  let templateFileName = `${componentName}.tsx`;
  let templatePath = path.join(templatesDir, "components", templateFileName);
  let isPrimitive = false;

  if (!fs.existsSync(templatePath)) {
    // Check if it's a typescript primitive or helper ending in .ts
    templateFileName = `${componentName}.ts`;
    templatePath = path.join(templatesDir, "components", templateFileName);
  }

  if (!fs.existsSync(templatePath)) {
    // Check if it's a primitive hook in the primitives directory
    templateFileName = `${componentName}.ts`;
    templatePath = path.join(templatesDir, "primitives", templateFileName);
    if (fs.existsSync(templatePath)) {
      isPrimitive = true;
    }
  }

  if (!fs.existsSync(templatePath)) {
    templateFileName = `${componentName}.tsx`;
    templatePath = path.join(templatesDir, "primitives", templateFileName);
    if (fs.existsSync(templatePath)) {
      isPrimitive = true;
    }
  }

  if (!fs.existsSync(templatePath)) {
    console.error(pc.red(`❌ Template '${componentName}' not found in the registry.`));
    console.log(pc.yellow("Available components: button, tabs, input, dialog, dropdown, tooltip, switch, loading, command-palette, slash-command-input, layout, drawer"));
    console.log(pc.yellow("Available primitives: use-button, use-dropdown, use-focus-manager, use-input, use-keyboard-shortcut, use-loading, use-tabs, use-tooltip"));
    process.exit(1);
  }

  // Read template content
  let componentContent = fs.readFileSync(templatePath, "utf-8");

  // Scan and parse dependencies
  const externalDependencies = extractExternalDependencies(componentContent);

  // Write file to target path
  const targetSubDir = isPrimitive ? "primitives" : "";
  const targetDir = path.join(cwd, config.paths.components, targetSubDir);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const targetFilePath = path.join(targetDir, templateFileName);
  const displayPath = targetSubDir ? `${config.paths.components}/${targetSubDir}/${templateFileName}` : `${config.paths.components}/${templateFileName}`;
  
  // Safety check if already exists
  if (fs.existsSync(targetFilePath)) {
    console.log(pc.yellow(`⚠️ Template '${componentName}' already exists in your workspace at ${displayPath}.`));
    console.log(pc.yellow("Overwriting file..."));
  }

  fs.writeFileSync(targetFilePath, componentContent);
  console.log(pc.green(`✅ Scaffolded ${pc.bold(componentName)} into: ${pc.bold(displayPath)}`));

  // Install external dependencies in host project if any found
  if (externalDependencies.length > 0) {
    console.log(pc.cyan(`\n🔍 Found external dependencies for '${componentName}': ${externalDependencies.join(", ")}`));
    
    const packageJsonPath = path.join(cwd, "package.json");
    if (fs.existsSync(packageJsonPath)) {
      try {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
        if (!packageJson.dependencies) {
          packageJson.dependencies = {};
        }

        let updated = false;
        for (const dep of externalDependencies) {
          if (!packageJson.dependencies[dep]) {
            // Add latest version (or hardcode fallback if needed)
            packageJson.dependencies[dep] = "latest";
            updated = true;
            console.log(pc.green(`✅ Added dependency: ${dep}`));
          }
        }

        if (updated) {
          fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
          console.log(pc.cyan(`\n🚀 Dependencies updated. Please run your package manager install command.`));
        } else {
          console.log(pc.green("✨ All dependencies are already satisfied."));
        }
      } catch (e) {
        console.warn(pc.yellow("⚠️ Failed to automatically add dependencies to package.json. Please add them manually:"), externalDependencies);
      }
    }
  }
}
