---
title: CLI and GitHub Action
description: Command-line usage, flags, exit codes, and the composite GitHub Action.
---

# CLI and GitHub Action

## CLI

```sh
npx -y github:epistemedeus/ai-readiness yoursite.com
npx -y github:epistemedeus/ai-readiness yoursite.com --json
npx -y github:epistemedeus/ai-readiness mcp   # start the stdio MCP server
```

The CLI ([index.js](https://github.com/epistemedeus/ai-readiness/blob/fe572745494944f55b75d58c63d5db3162572cfc/index.js)) prints a scored report with PASS/WARN/FAIL
lines and a fix hint per gap. Flags and behaviors:

- `--json`: print the raw `run()` result as JSON and exit 0
- `mcp` or `--mcp`: switch to the stdio MCP server instead of the one-shot check
- Package bins: `ai-readiness` (CLI and MCP launcher) and `ai-readiness-mcp`
  (MCP server directly) ([package.json](https://github.com/epistemedeus/ai-readiness/blob/fe572745494944f55b75d58c63d5db3162572cfc/package.json))
- Errors (bad URL, non-public host, fetch failure) print to stderr and exit 1

## GitHub Action

The repo doubles as a composite action ([action.yml](https://github.com/epistemedeus/ai-readiness/blob/fe572745494944f55b75d58c63d5db3162572cfc/action.yml)): input
`url` (required), runs the CLI against it. Example:

```yaml
- uses: epistemedeus/ai-readiness@main
  with:
    url: https://yoursite.com
```
