import type { Stage } from './types';

/** The pipeline. Order is the contract: never generate before exploring,
 *  never heal before triage classifies the failure. */
export const PIPELINE: Stage[] = [
  { id: 'plan',     agent: 'agents/planner.md',     skills: ['test-planning'],                       mcp: ['atlassian', 'fetch'],        artifact: 'specs/<target>.test-plan.md' },
  { id: 'explore',  agent: 'agents/explorer.md',    skills: ['locator-strategy'],                    mcp: ['playwright'],                artifact: 'specs/<target>.exploration.md' },
  { id: 'generate', agent: 'agents/generator.md',   skills: ['playwright-authoring', 'test-data-management'], mcp: ['filesystem'],        artifact: 'src/pages/<target>/ + tests/<target>/' },
  { id: 'execute',  agent: 'agents/executor.md',    skills: ['reporting'],                           mcp: ['filesystem'],                artifact: 'test-results/results.json' },
  { id: 'review',   agent: 'agents/reviewer.md',    skills: ['playwright-authoring', 'locator-strategy'], mcp: ['github'],                artifact: 'review verdict in run summary' },
  { id: 'triage',   agent: 'agents/triage.md',      skills: ['failure-triage', 'jira-defect-management'], mcp: ['atlassian'],             artifact: 'classified failures + draft defects',
    approvalGate: 'Human approval before creating/updating any Jira issue' },
  { id: 'heal',     agent: 'agents/healer.md',      skills: ['locator-strategy'],                    mcp: ['playwright', 'filesystem'],  artifact: 'minimal locator/flow fix + green rerun',
    approvalGate: 'Human approval before weakening any assertion' },
  { id: 'report',   agent: 'agents/orchestrator.md', skills: ['reporting'],                          mcp: ['atlassian', 'github'],       artifact: 'artifacts/runs/<target>-summary.md' },
];
