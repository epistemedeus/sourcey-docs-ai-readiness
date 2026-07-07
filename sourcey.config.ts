// Sourcey docs for ai-readiness: the AI-search visibility checker library
// behind samedaydesk.com/tools/ai-readiness. MCP snapshot + source-cited guides.
// Hosted at https://samedaydesk.com/docs/ai-readiness/
export default {
  name: "ai-readiness",
  siteUrl: "https://samedaydesk.com",
  baseUrl: "/docs/ai-readiness",
  repo: "https://github.com/epistemedeus/ai-readiness",
  navigation: {
    tabs: [
      {
        tab: "MCP Reference",
        slug: "",
        mcp: "mcp.json",
      },
      {
        tab: "Guides",
        slug: "guides",
        groups: [
          {
            group: "Reference",
            pages: ["overview", "checks", "crawlers", "fix-outputs", "library", "cli", "http-server"],
          },
        ],
      },
    ],
  },
};
