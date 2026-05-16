import { Command } from "commander";
import { client } from "../lib/client.js";
import { output } from "../lib/output.js";
import { handleError } from "../lib/errors.js";
import { cleanObject } from "../lib/helpers.js";

export const billingEntitiesResource = new Command("billing-entities").description("Manage reusable billing entities in Codelynx");

billingEntitiesResource
  .command("list")
  .description("List billing entities")
  .option("--json", "Output as JSON")
  .action(async (opts: { json?: boolean }) => {
    try {
      const data = await client.post("/list_billing_entities", {});
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

billingEntitiesResource
  .command("create")
  .description("Create a billing entity")
  .requiredOption("--name <name>", "Entity name")
  .requiredOption("--address <address>", "Entity address")
  .option("--json", "Output as JSON")
  .action(async (opts: { name: string; address: string; json?: boolean }) => {
    try {
      const data = await client.post("/create_billing_entity", { name: opts.name, address: opts.address });
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

billingEntitiesResource
  .command("update")
  .description("Update a billing entity")
  .requiredOption("--id <id>", "Entity ID")
  .option("--name <name>", "Entity name")
  .option("--address <address>", "Entity address")
  .option("--json", "Output as JSON")
  .action(async (opts: { id: string; name?: string; address?: string; json?: boolean }) => {
    try {
      const data = await client.post("/update_billing_entity", cleanObject({ id: opts.id, name: opts.name, address: opts.address }));
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });

billingEntitiesResource
  .command("delete")
  .description("Delete a billing entity by id")
  .requiredOption("--id <id>", "Entity ID")
  .option("--json", "Output as JSON")
  .action(async (opts: { id: string; json?: boolean }) => {
    try {
      const data = await client.post("/delete_billing_entity", { id: opts.id });
      output(data, { json: opts.json });
    } catch (err) { handleError(err, opts.json); }
  });
