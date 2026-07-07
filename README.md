# sourcey-docs-ai-readiness

A reproducible [Sourcey](https://sourcey.com) documentation site for
[ai-readiness](https://github.com/epistemedeus/ai-readiness), the open-source
AI-search visibility checker behind the hosted tool at
[samedaydesk.com/tools/ai-readiness](https://samedaydesk.com/tools/ai-readiness).

- Live docs: https://samedaydesk.com/docs/ai-readiness/
- Target: `ai-readiness` v1.1.3 (commit `fe572745494944f55b75d58c63d5db3162572cfc`), MIT
- Documented surface: 37 items (2 MCP tools with schemas, 3 library exports, 5 transports and endpoints, 4 CLI concepts, 6 weighted checks, 7 tracked crawlers, and more), enumerated with pinned-commit source URLs in `surface.json` (inside the skill directory)
- Provenance: the library's own `manifest.json` declares homepage samedaydesk.com; the docs live on that declared home with an inbound link from the site's resources hub
- Generator: Sourcey v3.6.4 (MCP adapter + markdown guides); snapshot via mcp-parser 0.4.0 from the live server
- Governed proof: runx-cli 0.6.14 receipt (`runx verify` valid)

## Layout

- `sourcey.config.ts`, `mcp.json`, `*.md`: the Sourcey inputs (config, live-server MCP snapshot, 7 guide pages).
- `site/`: the full generated static site (what is served live).
- `skill/sourcey-mcpdocs-audit/`: a governed runx skill that recomputes the documented surface and machine-checks the declared-homepage provenance.
- `delivery/`: evidence.json, report.md, and the sealed receipt.

## Reproduce

```sh
mcp-parser snapshot --stdio "npx -y github:epistemedeus/ai-readiness mcp" -o mcp.json
sourcey build -o site
```

Verify the receipt:

```sh
RUNX_RECEIPT_VERIFY_KID=epistemedeus-secret-catcher \
RUNX_RECEIPT_VERIFY_ED25519_PUBLIC_KEY_BASE64=WsDXUw1Os7UbLMG+qDfsbTAysd30qEeXfZsgNyzVFTc= \
runx verify --receipt delivery/receipt.json -j
```
