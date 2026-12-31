export type StageId =
  | 'plan' | 'explore' | 'generate' | 'execute' | 'review' | 'heal' | 'triage' | 'report';

export interface Stage {
  id: StageId;
  agent: string;          // file in agents/
  skills: string[];       // folders in skills/
  mcp: string[];          // MCP servers the agent may use
  artifact: string;       // expected output (relative path or description)
  approvalGate?: string;  // human decision required before this stage acts externally
}

export interface RunPlan {
  target: string;
  baseUrl: string;
  dryRun: boolean;
  createdAt: string;
  stages: Stage[];
}

export interface StageResult {
  stage: StageId;
  status: 'planned' | 'passed' | 'failed' | 'skipped';
  detail: string;
}
