# codelynx-cli

CLI for Codelynx business tools - invoices, payslips, files, billing entities, and raw tool calls. Made with [api2cli.dev](https://api2cli.dev).

## Install

```bash
npx api2cli install codelynx-cli
```

or directly from GitHub:

```bash
npx api2cli install Melvynx/codelynx-cli
```

## Authentication

```bash
codelynx-cli auth set "your-token"
codelynx-cli auth test --json
```

Token file: `~/.config/tokens/codelynx-cli.txt`.

## Usage

```bash
codelynx-cli --help
codelynx-cli <resource> --help
codelynx-cli <resource> <action> --help
```

Always use `--json` in agent/script workflows.

## Resources

Run:

```bash
codelynx-cli --help
```

to see the currently supported resources and commands.

## Development

```bash
bun install
npx api2cli bundle codelynx
npx api2cli link codelynx
codelynx-cli --help
```
