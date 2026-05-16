import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";
import { cleanObject, parseInteger, parseJsonObject, readJsonFile, saveBase64File } from "../lib/helpers.js";

export const invoicesResource = new Command("invoices").description("Manage invoices in Codelynx");

invoicesResource
  .command("list")
  .description("List invoices")
  .option("--limit <n>", "Max results")
  .option("--json", "Output as JSON")
  .action(async (opts: { limit?: string; json?: boolean }) => {
    try {
      const data = await client.post("/list_invoices", cleanObject({ limit: parseInteger(opts.limit) }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

invoicesResource
  .command("get")
  .description("Get an invoice by id or number")
  .option("--id <id>", "Invoice ID")
  .option("--number <n>", "Invoice number")
  .option("--json", "Output as JSON")
  .action(async (opts: { id?: string; number?: string; json?: boolean }) => {
    try {
      const data = await client.post("/get_invoice", cleanObject({ id: opts.id, number: parseInteger(opts.number) }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

invoicesResource
  .command("create")
  .description("Create an invoice")
  .option("--body <json>", "Full request body JSON")
  .option("--file <path>", "Path to request JSON file")
  .option("--json", "Output as JSON")
  .addHelpText("after", "\nExample:\n  codelynx-cli invoices create --file ./invoice.json --json")
  .action(async (opts: { body?: string; file?: string; json?: boolean }) => {
    try {
      const body = opts.file ? readJsonFile(opts.file) : parseJsonObject(opts.body);
      const data = await client.post("/create_invoice", body);
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

invoicesResource
  .command("update")
  .description("Update an invoice")
  .option("--body <json>", "Full request body JSON")
  .option("--file <path>", "Path to request JSON file")
  .option("--json", "Output as JSON")
  .action(async (opts: { body?: string; file?: string; json?: boolean }) => {
    try {
      const body = opts.file ? readJsonFile(opts.file) : parseJsonObject(opts.body);
      const data = await client.post("/update_invoice", body);
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

invoicesResource
  .command("delete")
  .description("Delete an invoice by id")
  .requiredOption("--id <id>", "Invoice ID")
  .option("--json", "Output as JSON")
  .action(async (opts: { id: string; json?: boolean }) => {
    try {
      const data = await client.post("/delete_invoice", { id: opts.id });
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

invoicesResource
  .command("pdf")
  .description("Download an invoice PDF by id or number")
  .option("--id <id>", "Invoice ID")
  .option("--number <n>", "Invoice number")
  .option("--output <path>", "Optional output file path")
  .option("--json", "Output as JSON")
  .action(async (opts: { id?: string; number?: string; output?: string; json?: boolean }) => {
    try {
      const data = await client.post("/download_invoice_pdf", cleanObject({ id: opts.id, number: parseInteger(opts.number) })) as Record<string, unknown>;
      if (opts.output && typeof data.base64 === "string") {
        const bytes = saveBase64File(data.base64, opts.output);
        output({ ...data, outputPath: opts.output, bytesWritten: bytes }, { json: opts.json });
        return;
      }
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });
