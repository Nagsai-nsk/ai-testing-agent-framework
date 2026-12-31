# MCP Setup

Configs are committed for two client styles; both define the same servers:

| Server | Purpose | Transport |
|---|---|---|
| `playwright` | Browser exploration/automation for agents (`@playwright/mcp`, network+storage caps) | stdio `npx` |
| `atlassian` | Jira + Confluence (official Atlassian Rovo MCP) | HTTP `https://mcp.atlassian.com/v2/mcp` |
| `github` | Repos, issues, PRs (official GitHub MCP) | HTTP `https://api.githubcopilot.com/mcp/` |
| `filesystem` | Scoped file access to this repo | stdio `npx` |
| `fetch` | Fetch web pages/docs as markdown | stdio `uvx` |
| `memory` | Cross-session agent memory graph | stdio `npx` |
| `sequential-thinking` | Structured multi-step reasoning | stdio `npx` |

- **Claude Code / Cursor / generic:** uses `.mcp.json` in the repo root.
  Atlassian and GitHub prompt for OAuth sign-in on first use — no tokens in
  the repo. For headless Jira, an org admin must enable API-token auth in
  Atlassian Administration → Rovo → Rovo MCP Server → Authentication.
- **VS Code (Copilot):** uses `.vscode/mcp.json` (`servers` key).
- **Prereqs:** Node 20+ for `npx` servers; `uv` (`uvx`) for `fetch`.
  Playwright MCP downloads its browser on first use.
- **Safety:** Playwright MCP drives a real browser profile — only point it at
  demo/test environments. Filesystem is scoped to this repo. Creating Jira
  issues/PRs always needs human approval (see `AGENTS.md`).
