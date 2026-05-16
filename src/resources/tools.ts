import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";
import { parseJsonObject } from "../lib/helpers.js";

export const toolsResource = new Command("tools").description("Inspect available Codelynx tools and run arbitrary tool calls");

toolsResource
  .command("list")
  .description("List the available tools and their schemas")
  .option("--json", "Output as JSON")
  .action(async (opts: { json?: boolean }) => {
    try {
      const data = await client.get("");
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });

toolsResource
  .command("run")
  .description("Run any tool by name with a JSON body")
  .requiredOption("--name <toolName>", "Tool name")
  .option("--body <json>", "JSON object body", "{}")
  .option("--json", "Output as JSON")
  .action(async (opts: { name: string; body: string; json?: boolean }) => {
    try {
      const data = await client.post(`/${opts.name}`, parseJsonObject(opts.body));
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
