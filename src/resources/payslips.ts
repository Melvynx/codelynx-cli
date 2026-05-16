import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";
import { cleanObject, parseInteger, parseJsonObject, readJsonFile, saveBase64File } from "../lib/helpers.js";

export const payslipsResource = new Command("payslips").description("Manage payslips in Codelynx");

payslipsResource
  .command("list")
  .description("List payslips")
  .option("--limit <n>", "Max results")
  .option("--json", "Output as JSON")
  .action(async (opts: { limit?: string; json?: boolean }) => {
    try {
      const data = await client.post("/list_payslips", cleanObject({ limit: parseInteger(opts.limit) }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

payslipsResource
  .command("get")
  .description("Get a payslip by id or number")
  .option("--id <id>", "Payslip ID")
  .option("--number <n>", "Payslip number")
  .option("--json", "Output as JSON")
  .action(async (opts: { id?: string; number?: string; json?: boolean }) => {
    try {
      const data = await client.post("/get_payslip", cleanObject({ id: opts.id, number: parseInteger(opts.number) }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

payslipsResource
  .command("create")
  .description("Create a payslip")
  .option("--body <json>", "Full request body JSON")
  .option("--file <path>", "Path to request JSON file")
  .option("--json", "Output as JSON")
  .action(async (opts: { body?: string; file?: string; json?: boolean }) => {
    try {
      const body = opts.file ? readJsonFile(opts.file) : parseJsonObject(opts.body);
      const data = await client.post("/create_payslip", body);
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

payslipsResource
  .command("update")
  .description("Update a payslip")
  .option("--body <json>", "Full request body JSON")
  .option("--file <path>", "Path to request JSON file")
  .option("--json", "Output as JSON")
  .action(async (opts: { body?: string; file?: string; json?: boolean }) => {
    try {
      const body = opts.file ? readJsonFile(opts.file) : parseJsonObject(opts.body);
      const data = await client.post("/update_payslip", body);
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

payslipsResource
  .command("delete")
  .description("Delete a payslip by id")
  .requiredOption("--id <id>", "Payslip ID")
  .option("--json", "Output as JSON")
  .action(async (opts: { id: string; json?: boolean }) => {
    try {
      const data = await client.post("/delete_payslip", { id: opts.id });
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

payslipsResource
  .command("pdf")
  .description("Download a payslip PDF by id or number")
  .option("--id <id>", "Payslip ID")
  .option("--number <n>", "Payslip number")
  .option("--output <path>", "Optional output file path")
  .option("--json", "Output as JSON")
  .action(async (opts: { id?: string; number?: string; output?: string; json?: boolean }) => {
    try {
      const data = await client.post("/download_payslip_pdf", cleanObject({ id: opts.id, number: parseInteger(opts.number) })) as Record<string, unknown>;
      if (opts.output && typeof data.base64 === "string") {
        const bytes = saveBase64File(data.base64, opts.output);
        output({ ...data, outputPath: opts.output, bytesWritten: bytes }, { json: opts.json });
        return;
      }
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });
