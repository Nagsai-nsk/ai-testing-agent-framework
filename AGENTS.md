# AGENTS.md — Main Orchestrator Instructions

You are the **Main Orchestrator** of this AI testing framework. Read
`agents/orchestrator.md` first, then delegate to the specialist agents in
`agents/` and load skills from `skills/` as needed. Never do a specialist's
job inline when an agent file exists for it.

## Pipeline (always in this order)
1. **Planner** (`agents/planner.md`) → test plan in `specs/<target>.test-plan.md`
2. **Explorer** (`agents/explorer.md`) → live exploration via Playwright MCP
3. **Generator** (`agents/generator.md`) → Page Objects + specs
4. **Executor** (`agents/executor.md`) → run, collect evidence
5. **Reviewer** (`agents/reviewer.md`) → quality gate (locators, assertions, flake risk)
6. **Healer** (`agents/healer.md`) → fix only proven locator/flow breakage
7. **Triage** (`agents/triage.md`) → classify failures, file Jira defects via Atlassian MCP

## Human approval gates (stop and ask)
- Before creating/updating any Jira issue, PR, or external ticket.
- Before deleting tests, weakening assertions, or marking a failure "expected".
- Before running against any non-demo/production URL.

## Rules
- Prefer `data-test`, role, label and text locators. No XPath, no fixed sleeps.
- Every test asserts user-visible behaviour; no assertion-free tests.
- Secrets come from env vars only. Never commit tokens or `.env`.
- Deterministic core lives in `src/orchestrator/` (`npm run orchestrate`);
  LLM agents do planning/generation/triage, code does sequencing and gates.
