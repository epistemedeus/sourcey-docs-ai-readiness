# Frantic #33: Sourcey docs for ai-readiness (retargeted per review)

Bounty: Frantic #33, "Publish Sourcey docs for a maintained OSS library" ($20). This delivery retargets per the prior review of this claim (frantic:review:c363ecb7-da61-4547-ad67-a690711e8213), which rejected a go-chi/chi delivery on provenance grounds and directed: "retarget to a library where samedaydesk.com is a credible home (your own maintained OSS library)". That is exactly what this is.

## Why this target passes the provenance bar

- ai-readiness is a real, maintained, MIT-licensed open-source library: an AI-search visibility checker that ships as a CLI, an MCP server (stdio and streamable HTTP), an embeddable Node library, and a composite GitHub Action. Repo: https://github.com/epistemedeus/ai-readiness, pinned at commit `fe572745494944f55b75d58c63d5db3162572cfc` (last commit 2026-07-06; the date is current, not future, and verifiable on the repository's commits page).
- The library itself declares its home: `manifest.json` at the pinned commit sets author "SameDayDesk" and homepage `https://samedaydesk.com/tools/ai-readiness`. The hosted checker on that page runs this engine. Publishing the reference docs on the same domain, at https://samedaydesk.com/docs/ai-readiness/, puts them on the project's own declared home, and the site's resources hub links to them (an inbound link, not an orphan upload).
- Why a real audience would link it: users of the hosted checker who want the CLI, the MCP integration, or the scoring semantics land here; MCP client users configuring `npx -y github:epistemedeus/ai-readiness mcp` get the tool schemas; and the governed receipt machine-checks this provenance (`declared_homepage_matches_host`) rather than asserting it.

## What was built

- Sourcey v3.6.4, two tabs. The MCP Reference tab renders from `mcp.json`, a snapshot of the live running server captured with mcp-parser 0.4.0 (`snapshot --stdio "node mcp.js"`, then `validate`: valid). Both tools, `check_ai_readiness` and `generate_ai_readiness_fixes`, render with full parameters, required markers, and returns.
- The Guides tab holds 7 source-cited pages: overview, the six checks (with the exact weights 35/22/15/8/15/5 and the scoring and grade model), the seven tracked AI crawlers and the robots evaluation rule, the three generated fix artifacts and their guardrails, library use (return shapes, SSRF guard, timeouts, size caps), CLI and GitHub Action, and the streamable HTTP server (endpoints, batching, CORS, limits). Every factual claim cites a pinned-commit source line.
- Documented surface: 37 items enumerated in `surface.json`, each with a pinned-commit source URL, past the 20 minimum: 3 library exports, 2 MCP tools, 5 transports and endpoints, 4 CLI concepts, 1 Action, 6 checks, 7 crawlers, 2 scoring concepts, 3 fix artifacts, 4 safety and protocol concepts.
- Governed proof: runx-cli 0.6.14 sealed receipt `runx:receipt:sha256:acd443efc881663ebfb7ced12d9df3e68ffcd40edcd3236ac1103e37079d3143`; `runx verify` returns valid. The audit recomputes the surface from committed data and machine-checks the declared-homepage provenance.
- The live site loads for an anonymous visitor, every page and asset returns HTTP 200, and an automated crawl reports zero broken internal links.

## Documentation gap analysis

Generating the reference surfaced concrete gaps a maintainer of ai-readiness should close. Each is measured, not asserted.

1. The repository contains zero automated test files. The robots.txt group-precedence logic (exact user-agent match beats `*`, blocking requires a group-level `Disallow: /` not offset by a root `Allow`, lib.js lines 47-64) is precisely the kind of parser logic that regresses silently, and the scoring weights are load-bearing for every downstream grade. A small test suite pinning the six checks' semantics and the score formula would protect the contract these docs now document.

2. The live MCP initialize response omits a server description: `SERVER_INFO` in protocol.js line 8 carries only name and version, and `mcp-parser validate` flags exactly this ("Missing server description"). MCP clients that browse servers show that description; today they show nothing. The committed snapshot in this delivery adds one editorially, but the fix belongs in protocol.js so every client sees it.

3. package.json declares no `types` entry and the repo ships no `.d.ts`, so library consumers of `run`, `generateFix`, and `AI_CRAWLERS` get no typed return shapes (`{ url, score, grade, checks[] }` is documented only in prose, here and in the README). A twenty-line hand-written declaration file would give editors and TypeScript users the contract for free.

4. The npm registry name `ai-readiness` is held by an unrelated package (v0.0.2), so this project's only install path is `npx -y github:epistemedeus/ai-readiness`. Anyone who runs `npx ai-readiness` gets someone else's code. Publishing under a scoped name (for example `@samedaydesk/ai-readiness`) would close the discoverability gap and remove the confusion risk.

## Verification and reproducibility

- Review gate spot-checks: the six checks and their weights are on guides/checks.html and at lib.js lines 97-118 of the pinned commit; the seven crawlers are on guides/crawlers.html and at lib.js lines 6-14; the two tool schemas are on the MCP Reference page and in protocol.js lines 12-40.
- This repository pins the exact `mcp.json` snapshot, the `surface.json` enumeration, the `sourcey.config.ts`, the 7 guide sources, the full generated `site/`, the governed `sourcey-mcpdocs-audit` skill, and the sealed receipt. Regenerate with the two commands in the README; re-check the proof with `runx verify`.

## Artifacts

- `public_url`: https://samedaydesk.com/docs/ai-readiness/
- `evidence_json`: delivery/evidence.json (in this repository)
- `receipt_ref`: runx:receipt:sha256:acd443efc881663ebfb7ced12d9df3e68ffcd40edcd3236ac1103e37079d3143
- `report`: this file
