#!/usr/bin/env node
import { Command } from "commander";
import { initCommand } from "./commands/init";
import { addCommand } from "./commands/add";

const program = new Command();

program
  .name("system-cli")
  .description("Pluggable SaaS UI System Command-Line Tool")
  .version("0.1.0");

program
  .command("init")
  .description("Initialize the UI system and configure Tailwind CSS tokens in your project")
  .action(async () => {
    try {
      await initCommand();
    } catch (error) {
      console.error("Initialization failed:", error);
      process.exit(1);
    }
  });

program
  .command("add <component>")
  .description("Scaffold and eject a component directly into your local workspace")
  .action(async (component) => {
    try {
      await addCommand(component);
    } catch (error) {
      console.error(`Failed to add component '${component}':`, error);
      process.exit(1);
    }
  });

program.parse(process.argv);
