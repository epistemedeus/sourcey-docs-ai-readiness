---
name: sourcey-mcpdocs-audit
description: Governed validation of a published Sourcey documentation site for an MCP-server library. Recomputes the documented surface from a committed MCP snapshot and a pinned-commit source enumeration, and machine-checks provenance by requiring the publish host to equal the homepage the library itself declares in its pinned manifest. Reads only local public data; no network, publish, or mutation.
---

# sourcey-mcpdocs-audit

A small governed check that a published Sourcey docs site for an MCP-server
library is backed by a real, pinned, adequately large documented surface, and
that it lives on the home the library itself declares.

## Inputs

- `server_name` / `server_version`: the MCP server identity the docs cover.
- `pinned_commit`: the 40-hex commit the docs were generated from.
- `license`: the target's license; must match the pinned manifest.
- `public_url`: the public URL the docs are served from.
- `min_items` (default 20) / `min_tools` (default 2): documented-surface minimums.

## What it does

1. Reads the committed `mcp.json` (live-server snapshot via mcp-parser),
   `surface.json` (the documented-item enumeration, each item referenced to a
   pinned-commit source URL), and the target's pinned `manifest.json`.
2. Recomputes: tool count with schemas, enumerated documented items, and
   whether every item cites the pinned commit.
3. Machine-checks provenance: `manifest.homepage` and the docs `public_url`
   must share the library's declared home domain.
4. Emits a `sourcey.mcpdocs.audit.result.v1` object. Exit 0 seals a passing
   receipt; any failed assertion is a governed stop (exit 64).

The skill performs no network access and publishes nothing.
