# Architecture

```
            ┌──────────────────── Main Orchestrator (AGENTS.md) ───────────────────┐
 Jira ──► Planner ──► Explorer ──► Generator ──► Executor ──► Reviewer ──► Report
 (Atlassian   │           │            │             │            │           │
  MCP)        ▼           ▼            ▼             ▼            ▼           ▼
          test plan   exploration   POM+specs    results     quality    Jira defects
                        notes       (Playwright)  + traces     gate      (approval)
                                          ▲             │
                                          └── Healer ◄──┴── Triage (classify first)
```

- **LLM agents** (`agents/*.md`) do judgement work: planning, exploring,
  generating, reviewing, triaging. **Skills** (`skills/*/SKILL.md`) are the
  reusable playbooks they load. **MCP servers** give them hands (below).
- **Deterministic orchestrator** (`src/orchestrator/`) owns stage order,
  artifact checks and approval gates in code, so runs are repeatable:
  `npm run orchestrate -- --target saucedemo` (add `--dry-run` to only plan).
- **Test code** is plain Playwright TypeScript: Page Objects in `src/pages/`,
  fixtures in `src/fixtures/`, data in `src/data/`, specs in `tests/`.
  It runs with or without any AI agent.
