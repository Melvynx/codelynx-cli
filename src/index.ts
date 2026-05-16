#!/usr/bin/env bun
import { Command } from "commander";
import { globalFlags } from "./lib/config.js";
import { authCommand } from "./commands/auth.js";
import { invoicesResource } from "./resources/invoices.js";
import { payslipsResource } from "./resources/payslips.js";
import { filesResource } from "./resources/files.js";
import { billingEntitiesResource } from "./resources/billing-entities.js";
import { toolsResource } from "./resources/tools.js";

const program = new Command();

program
  .name("codelynx-cli")
  .description("Manage Codelynx business tools for invoices, payslips, files, and billing entities")
  .version("0.1.0")
  .option("--json", "Output as JSON", false)
  .option("--format <fmt>", "Output format: text, json, csv, yaml", "text")
  .option("--verbose", "Enable debug logging", false)
  .option("--no-color", "Disable colored output")
  .option("--no-header", "Omit table/csv headers (for piping)")
  .hook("preAction", (_thisCmd, actionCmd) => {
    const root = actionCmd.optsWithGlobals();
    globalFlags.json = root.json ?? false;
    globalFlags.format = root.format ?? "text";
    globalFlags.verbose = root.verbose ?? false;
    globalFlags.noColor = root.color === false;
    globalFlags.noHeader = root.header === false;
  });

program.addCommand(authCommand);
program.addCommand(invoicesResource);
program.addCommand(payslipsResource);
program.addCommand(filesResource);
program.addCommand(billingEntitiesResource);
program.addCommand(toolsResource);

program.parse();
