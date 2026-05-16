import { homedir } from "os";
import { join } from "path";

export const APP_NAME = "codelynx";
export const APP_CLI = "codelynx-cli";
export const BASE_URL = "https://codelynx.dev/api/tools";
export const AUTH_TYPE = "bearer";
export const AUTH_HEADER = "Authorization";
export const TOKEN_PATH = join(homedir(), ".config", "tokens", `${APP_NAME}-cli.txt`);

export const globalFlags = {
  json: false,
  format: "text" as "text" | "json" | "csv" | "yaml",
  verbose: false,
  noColor: false,
  noHeader: false,
};
