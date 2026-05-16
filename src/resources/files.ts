import { Command } from "commander";
import { basename } from "path";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { CliError, handleError } from "../lib/errors.js";
import { cleanObject, parseInteger, toBase64FromFile, parseJsonObject } from "../lib/helpers.js";

export const filesResource = new Command("files").description("Manage uploaded files in Codelynx");

filesResource
  .command("list")
  .description("List uploaded files")
  .option("--search <query>", "Filename search")
  .option("--limit <n>", "Max results")
  .option("--cursor <cursor>", "Pagination cursor")
  .option("--json", "Output as JSON")
  .action(async (opts: { search?: string; limit?: string; cursor?: string; json?: boolean }) => {
    try {
      const data = await client.post("/list_files", cleanObject({ search: opts.search, limit: parseInteger(opts.limit), cursor: opts.cursor }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

filesResource
  .command("get")
  .description("Get file metadata by id or key")
  .option("--id <id>", "File ID")
  .option("--key <key>", "File key")
  .option("--json", "Output as JSON")
  .action(async (opts: { id?: string; key?: string; json?: boolean }) => {
    try {
      const data = await client.post("/get_file", cleanObject({ id: opts.id, key: opts.key }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

filesResource
  .command("upload")
  .description("Upload a file")
  .option("--path <path>", "Local file path")
  .option("--filename <name>", "Uploaded filename, defaults to basename(path)")
  .option("--base64 <data>", "Raw base64 or data URL")
  .option("--content-type <type>", "Content type")
  .option("--body <json>", "Full request body JSON")
  .option("--json", "Output as JSON")
  .action(async (opts: { path?: string; filename?: string; base64?: string; contentType?: string; body?: string; json?: boolean }) => {
    try {
      let body: Record<string, unknown>;
      if (opts.body) {
        body = parseJsonObject(opts.body);
      } else if (opts.path) {
        body = cleanObject({
          filename: opts.filename ?? basename(opts.path),
          base64: toBase64FromFile(opts.path),
          contentType: opts.contentType,
        });
      } else if (opts.base64 && opts.filename) {
        body = cleanObject({ filename: opts.filename, base64: opts.base64, contentType: opts.contentType });
      } else {
        throw new CliError(2, "Provide either --body, or --path, or both --filename and --base64.");
      }
      const data = await client.post("/upload_file", body);
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

filesResource
  .command("delete")
  .description("Delete a file by id")
  .requiredOption("--id <id>", "File ID")
  .option("--json", "Output as JSON")
  .action(async (opts: { id: string; json?: boolean }) => {
    try {
      const data = await client.post("/delete_file", { id: opts.id });
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });
