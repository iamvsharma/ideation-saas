import fs from "fs";
import path from "path";
import prompts from "prompts";
import pc from "picocolors";

interface PackageJson {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
}

export async function initCommand() {
  console.log(pc.cyan("\n⚙️  Initializing Pluggable SaaS UI System...\n"));

  const cwd = process.cwd();
  const packageJsonPath = path.join(cwd, "package.json");

  if (!fs.existsSync(packageJsonPath)) {
    console.error(pc.red("❌ package.json not found in the current directory."));
    console.error(pc.yellow("Please run this command from the root of your project."));
    process.exit(1);
  }

  let packageJson: PackageJson = {};
  try {
    packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
  } catch (error) {
    console.error(pc.red("❌ Failed to parse package.json."));
    process.exit(1);
  }

  // Detect Framework
  let detectedFramework: "nextjs" | "vite" = "vite";
  const allDeps = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };

  if (allDeps["next"]) {
    detectedFramework = "nextjs";
    console.log(pc.green("✨ Next.js project detected."));
  } else if (allDeps["vite"]) {
    detectedFramework = "vite";
    console.log(pc.green("✨ Vite project detected."));
  } else {
    console.log(pc.yellow("⚠️ No specific framework detected (Next.js/Vite). Defaulting to Vite."));
  }

  // Detect CSS entry point
  let defaultCssPath = detectedFramework === "nextjs" ? "app/globals.css" : "src/index.css";
  const commonCssPaths = [
    "app/globals.css",
    "src/app/globals.css",
    "src/index.css",
    "src/app.css",
    "src/main.css",
    "styles/globals.css",
  ];

  for (const cssPath of commonCssPaths) {
    if (fs.existsSync(path.join(cwd, cssPath))) {
      defaultCssPath = cssPath;
      console.log(pc.green(`✨ Found global stylesheet at: ${defaultCssPath}`));
      break;
    }
  }

  const defaultComponentsPath = detectedFramework === "nextjs" ? "components/ui" : "src/components/ui";

  // Prompt user
  const response = await prompts([
    {
      type: "select",
      name: "framework",
      message: "Which framework are you using?",
      choices: [
        { title: "Next.js (App Router)", value: "nextjs" },
        { title: "Vite + React", value: "vite" },
      ],
      initial: detectedFramework === "nextjs" ? 0 : 1,
    },
    {
      type: "text",
      name: "componentsPath",
      message: "Where should components be scaffolded?",
      initial: defaultComponentsPath,
    },
    {
      type: "text",
      name: "globalCss",
      message: "Where is your global CSS stylesheet located?",
      initial: defaultCssPath,
      validate: (value) => {
        const fullPath = path.join(cwd, value);
        if (!fs.existsSync(fullPath)) {
          return `File does not exist at ${fullPath}. Please verify path.`;
        }
        return true;
      },
    },
  ]);

  if (!response.framework || !response.componentsPath || !response.globalCss) {
    console.log(pc.yellow("\n⚠️ Initialization cancelled."));
    return;
  }

  const systemUiConfig = {
    framework: response.framework,
    styleType: "tailwind-v4",
    paths: {
      components: response.componentsPath,
      globalCss: response.globalCss,
    },
    plugins: {},
  };

  // Write system-ui.json
  const configPath = path.join(cwd, "system-ui.json");
  fs.writeFileSync(configPath, JSON.stringify(systemUiConfig, null, 2));
  console.log(pc.green(`\n✅ Created config file: ${pc.bold("system-ui.json")}`));

  // Update Stylesheet with theme.css import
  const cssFileFullPath = path.join(cwd, response.globalCss);
  let cssContent = fs.readFileSync(cssFileFullPath, "utf-8");
  const tokenImport = '@import "@system/tokens/theme.css";';

  if (!cssContent.includes(tokenImport)) {
    // Append to top of file or after tailwind import
    const tailwindImport = '@import "tailwindcss";';
    if (cssContent.includes(tailwindImport)) {
      cssContent = cssContent.replace(
        tailwindImport,
        `${tailwindImport}\n${tokenImport}`
      );
    } else {
      cssContent = `${tokenImport}\n${cssContent}`;
    }
    fs.writeFileSync(cssFileFullPath, cssContent);
    console.log(pc.green(`✅ Registered theme tokens in stylesheet: ${pc.bold(response.globalCss)}`));
  } else {
    console.log(pc.yellow(`ℹ️ Theme tokens already registered in ${response.globalCss}`));
  }

  // Update dependencies in package.json
  if (!packageJson.dependencies) {
    packageJson.dependencies = {};
  }

  // In a real CLI we would install these via npm registry,
  // but for local workspace linking or dev velocity, we add them as workspace references
  // if we detect we're running inside the monorepo, or standard npm versions otherwise.
  const isWorkspace = fs.existsSync(path.join(cwd, "pnpm-workspace.yaml"));

  packageJson.dependencies["@system/tokens"] = isWorkspace ? "workspace:*" : "^0.1.0";
  packageJson.dependencies["@system/primitives"] = isWorkspace ? "workspace:*" : "^0.1.0";

  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log(pc.green(`✅ Added token and primitive dependencies to package.json`));

  console.log(pc.cyan(`\n🚀 Initialized successfully! Now run ${pc.bold("pnpm install")} or equivalent.`));
  console.log(pc.cyan(`You can add components using: ${pc.bold("npx @system/cli add <component>")}\n`));
}
