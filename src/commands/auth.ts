import { Command } from "commander";
import { getToken, setToken, removeToken, hasToken, maskToken } from "../lib/auth.js";
import { client } from "../lib/client.js";
import { log } from "../lib/logger.js";
import { handleError } from "../lib/errors.js";
import { output } from "../lib/output.js";

export const authCommand = new Command("auth").description("Manage Codelynx tools API authentication");

authCommand
  .command("set")
  .description("Save your Codelynx API token")
  .argument("<token>", "Codelynx API token")
  .addHelpText("after", "\nExample:\n  codelynx-cli auth set cdx_...")
  .action((token: string) => {
    setToken(token);
    log.success("Token saved securely");
  });

authCommand
  .command("show")
  .description("Display current token, masked by default")
  .option("--raw", "Show the full unmasked token")
  .action((opts: { raw?: boolean }) => {
    if (!hasToken()) {
      log.warn("No token configured. Run: codelynx-cli auth set <token>");
      return;
    }
    const token = getToken();
    console.log(opts.raw ? token : `Token: ${maskToken(token)}`);
  });

authCommand
  .command("remove")
  .description("Delete the saved token")
  .action(() => {
    removeToken();
    log.success("Token removed");
  });

authCommand
  .command("test")
  .description("Verify your token works against the Codelynx tools API")
  .option("--json", "Output as JSON")
  .action(async (opts: { json?: boolean }) => {
    try {
      const data = await client.get("");
      output(data, { json: opts.json });
    } catch (err) {
      handleError(err, opts.json);
    }
  });
