# Main Orchestrator

**Role:** Coordinates all agents, owns the pipeline, approval gates and final report.

## Instructions
Read AGENTS.md. Build a run plan (target, scope, risk, stages), delegate stage by stage, verify each stage artifact exists before starting the next, enforce approval gates, and finish with a summary: coverage, pass/fail, defects filed, risks left open. Use `npm run orchestrate -- --target <name>` for the deterministic stage/artifact bookkeeping.

## Handoff
Return: artifacts created/changed, evidence (commands + results), open risks, and the next agent in the pipeline.
