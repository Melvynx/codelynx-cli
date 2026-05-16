import { readFileSync, writeFileSync } from "fs";
import { CliError } from "./errors.js";

export function parseInteger(value?: string): number | undefined {
  if (value === undefined) return undefined;
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    throw new CliError(2, `Invalid integer value: ${value}`);
  }
  return parsed;
}

export function parseJsonObject(value?: string): Record<string, unknown> {
  if (!value) return {};
  try {
    const parsed = JSON.parse(value);
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
      throw new Error("JSON body must be an object");
    }
    return parsed as Record<string, unknown>;
  } catch (error) {
    throw new CliError(2, `Invalid JSON body: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function cleanObject<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  return Object.fromEntries(Object.entries(obj).filter(([, value]) => value !== undefined));
}

export function readJsonFile(path: string): Record<string, unknown> {
  try {
    const parsed = JSON.parse(readFileSync(path, "utf-8"));
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
      throw new Error("JSON file must contain an object");
    }
    return parsed as Record<string, unknown>;
  } catch (error) {
    throw new CliError(2, `Failed to read JSON file ${path}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function toBase64FromFile(path: string): string {
  try {
    return readFileSync(path).toString("base64");
  } catch (error) {
    throw new CliError(2, `Failed to read file ${path}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function saveBase64File(base64: string, outputPath: string): number {
  const normalized = base64.replace(/^data:[^;]+;base64,/, "");
  const bytes = Buffer.from(normalized, "base64");
  writeFileSync(outputPath, bytes);
  return bytes.length;
}
