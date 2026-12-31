# ai-testing-agent-framework

Multi-agent AI testing framework: **planner → explorer → generator → executor
→ reviewer → triage/healer**, coordinated by a main orchestrator with human
approval gates, powered by Playwright + MCP (Jira/Atlassian, GitHub, Playwright,
filesystem, fetch, memory, sequential-thinking). Ships with a complete,
runnable automation suite for **SauceDemo (Swag Labs)**.

## What's inside

| Path | What |
|---|---|
| `AGENTS.md` | Main orchestrator instructions + approval gates |
| `agents/` | 10 specialist agents: orchestrator, planner, explorer, generator, executor, reviewer, healer, triage, API, accessibility |
| `skills/` | 9 reusable skills (planning, Playwright authoring, locators, API, Jira defects, triage, a11y, test data, reporting) |
| `.mcp.json` / `.vscode/mcp.json` | MCP servers: Playwright, Atlassian (Jira/Confluence), GitHub, filesystem, fetch, memory, sequential-thinking |
| `src/orchestrator/` | Deterministic pipeline runner: stage order, artifact checks, gates, run summary |
| `src/pages/saucedemo/` | Page Objects: Login, Inventory, Product, Cart, Checkout, Header |
| `src/fixtures/`, `src/data/` | Playwright fixtures, personas, products, expected errors |
| `tests/saucedemo/` | Login, inventory, cart, checkout, end-to-end specs (31 tests) |
| `tests/unit/` | Orchestrator + money-math unit tests |
| `specs/` | SauceDemo test plan + live exploration notes |
| `docs/` | Architecture, MCP setup, runbook |
| `.github/workflows/` | CI: typecheck, orchestrator dry-run, full browser matrix |

## Quick start

```bash
npm install
npx playwright install chromium        # add firefox webkit for the full matrix
npm run typecheck
npm run test:smoke                     # fast gate (Chromium project set in config)
npm run test:saucedemo                 # all SauceDemo flows
npm test                               # everything, all browsers
npm run report                         # HTML report
npm run orchestrate:dry-run            # agent pipeline plan + artifact checks
npm run orchestrate -- --target saucedemo   # plan + execute + summary
```

Demo target: https://www.saucedemo.com — `standard_user` / `secret_sauce`
(public credentials printed on its login page). Override with `BASE_URL`.

## Coverage (SauceDemo)

Login (valid, locked-out, wrong/unknown, empty fields, all 6 personas,
protected-page guard, error dismiss) · inventory (catalogue, 4 sorts, badge
add/remove, product detail) · cart (list, remove, continue shopping, empty,
reset state) · checkout (field validation order, cancel paths, subtotal +
8% tax totals, buy-everything, completion) · E2E journey with logout, menu,
footer. Tagged `@smoke` / `@regression`, scenario ids `TC-*` per test plan.

## Using the agents

Open this repo in an MCP client (Claude Code, Cursor, VS Code Copilot…).
The client picks up `.mcp.json` / `.vscode/mcp.json`; sign in to Atlassian
and GitHub via OAuth when prompted (no tokens in the repo — see
`docs/mcp-setup.md`). Then ask the orchestrator, e.g.:

> Plan, explore and automate the checkout flow for <url>; file Jira defects
> for real failures after my approval.

It follows `AGENTS.md`: plan → explore live via Playwright MCP → generate
Page Objects/specs → execute → review → triage (Jira via Atlassian MCP,
approval-gated) → heal only proven locator breakage.

## Safety

Agents never create Jira issues/PRs, weaken assertions, or run against
production without human approval. Secrets live in env vars only (`.env.example`).
