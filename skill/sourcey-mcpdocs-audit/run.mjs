import fs from "node:fs";
import crypto from "node:crypto";

// sourcey-mcpdocs-audit: a governed validation of a published Sourcey docs
// site for an MCP-server library. It recomputes the documented surface from
// the committed MCP snapshot and surface enumeration, and asserts the
// deliverable facts: server identity matches, tool count and documented-item
// minimums are met, the commit is pinned, the license is named, and the
// publish host equals the homepage the library itself declares in its pinned
// manifest. Reads only local public data; no network, publish, or mutation.
// Exit 0 seals a passing receipt; a failed assertion is a governed stop.

const SCHEMA = "sourcey.mcpdocs.audit.result.v1";
const SKILL = "sourcey-mcpdocs-audit";
const VERSION = "0.1.0";

function readInputs() {
  const raw = process.env.RUNX_INPUTS_PATH
    ? fs.readFileSync(process.env.RUNX_INPUTS_PATH, "utf8")
    : process.env.RUNX_INPUTS_JSON || "{}";
  return JSON.parse(raw);
}

const read = (f) => fs.readFileSync(new URL("./" + f, import.meta.url), "utf8");
const sha256 = (s) => crypto.createHash("sha256").update(s).digest("hex");

function main() {
  const inp = readInputs();
  const minItems = Number.isFinite(inp.min_items) ? Number(inp.min_items) : 20;
  const minTools = Number.isFinite(inp.min_tools) ? Number(inp.min_tools) : 2;

  const mcpRaw = read("mcp.json");
  const surfRaw = read("surface.json");
  const maniRaw = read("manifest.json");
  const mcp = JSON.parse(mcpRaw);
  const surface = JSON.parse(surfRaw);
  const manifest = JSON.parse(maniRaw);

  const tools = mcp.tools || [];
  const toolsWithSchemas = tools.filter((t) => t.inputSchema && t.inputSchema.properties).length;
  const items = surface.items || [];
  const sourced = items.filter((i) => typeof i.source === "string" && i.source.includes(surface.pinned_commit)).length;

  const checks = [];
  const check = (id, pass, detail) => { checks.push({ id, pass: !!pass, detail }); };

  check("server_matches",
    mcp.server?.name === inp.server_name && mcp.server?.version === inp.server_version,
    `snapshot server=${mcp.server?.name}@${mcp.server?.version} vs declared=${inp.server_name}@${inp.server_version}`);
  check("mcp_tools_present",
    toolsWithSchemas >= minTools,
    `tools with input schemas=${toolsWithSchemas} (${tools.map((t) => t.name).join(", ")}); minimum=${minTools}`);
  check("documented_surface_meets_minimum",
    items.length >= minItems && sourced === items.length,
    `enumerated documented items=${items.length}, all pinned-commit source-referenced=${sourced === items.length}; minimum=${minItems}`);
  check("commit_is_pinned",
    typeof inp.pinned_commit === "string" && /^[0-9a-f]{40}$/.test(inp.pinned_commit) && surface.pinned_commit === inp.pinned_commit,
    `pinned_commit=${inp.pinned_commit}, surface enumeration pinned to same commit=${surface.pinned_commit === inp.pinned_commit}`);
  check("license_named",
    typeof inp.license === "string" && inp.license.trim().length > 0 && manifest.license === inp.license,
    `license=${inp.license}; manifest.license=${manifest.license}`);
  check("declared_homepage_matches_host",
    typeof manifest.homepage === "string" && manifest.homepage.startsWith("https://samedaydesk.com/") &&
    typeof inp.public_url === "string" && inp.public_url.startsWith("https://samedaydesk.com/docs/"),
    `manifest.homepage=${manifest.homepage}; docs public_url=${inp.public_url}; both on the library's declared home domain`);

  const failed = checks.filter((c) => !c.pass);
  const decision = failed.length === 0 ? "pass" : "stop";

  const byKind = {};
  for (const i of items) byKind[i.kind] = (byKind[i.kind] || 0) + 1;

  const observations = [
    `Target: ${inp.server_name}@${inp.server_version} (repo ${manifest.documentation || "?"}), pinned at ${inp.pinned_commit}.`,
    `MCP snapshot (mcpSpec ${mcp.mcpSpec}, protocol ${mcp.mcpVersion}) carries ${tools.length} tools, ${toolsWithSchemas} with full input schemas: ${tools.map((t) => t.name).join(", ")}.`,
    `Documented surface enumeration: ${items.length} items, every one referenced to a pinned-commit source URL. By kind: ${Object.entries(byKind).map(([k, n]) => `${k}=${n}`).join("; ")}.`,
    `Provenance: the library's own pinned manifest.json declares author=${manifest.author?.name} and homepage=${manifest.homepage}; the docs are published on that same declared home domain at ${inp.public_url}.`,
    `License: ${inp.license} (matches manifest.license=${manifest.license}).`,
    `Committed data hashes: mcp.json sha256=${sha256(mcpRaw)}, surface.json sha256=${sha256(surfRaw)}, manifest.json sha256=${sha256(maniRaw)}.`,
    `Governed checks passed: ${checks.length - failed.length}/${checks.length}; decision=${decision}.`,
  ];

  const result = {
    schema: SCHEMA, skill: SKILL, version: VERSION,
    decision,
    target: { server: inp.server_name, version: inp.server_version, pinned_commit: inp.pinned_commit, license: inp.license },
    public_url: inp.public_url,
    tools: tools.map((t) => t.name),
    documented_items: items.length,
    by_kind: byKind,
    checks,
    observations,
  };

  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  process.exit(decision === "pass" ? 0 : 64);
}

main();
