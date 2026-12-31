# Runbook

## Quick start
```bash
npm install
npx playwright install chromium   # add firefox webkit for full matrix
npm run typecheck
npm run test:smoke                # fast gate
npm test                          # full suite (all browser projects)
npm run report                    # HTML report
npm run orchestrate:dry-run       # agent pipeline plan + artifacts
```

## Adding a new target site
1. Planner: `specs/<target>.test-plan.md`
2. Explorer: explore live via Playwright MCP → `specs/<target>.exploration.md`
3. Generator: `src/pages/<target>/`, `src/data/<target>.ts`, `tests/<target>/`
4. Executor + Reviewer gates, then Triage for any real defects (Jira, approved).

## Failure handling
Classify before fixing (see `skills/failure-triage`). Heal locators only when
live exploration proves the UI changed; file a Jira defect when behaviour broke.
