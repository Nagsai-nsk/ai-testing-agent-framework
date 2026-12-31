import { execSync } from 'child_process';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { PIPELINE } from './agents';
import type { RunPlan, StageResult } from './types';

export function buildPlan(target: string, baseUrl: string, dryRun: boolean): RunPlan {
  return {
    target, baseUrl, dryRun,
    createdAt: new Date().toISOString(),
    stages: PIPELINE.map(s => ({ ...s, artifact: s.artifact.replaceAll('<target>', target) })),
  };
}

export function renderPlan(plan: RunPlan): string {
  const rows = plan.stages.map((s, i) =>
    `| ${i + 1} | ${s.id} | ${s.agent} | ${s.skills.join(', ')} | ${s.mcp.join(', ')} | ${s.artifact} | ${s.approvalGate ?? '-'} |`);
  return [
    `# Run plan: ${plan.target}`,
    ``,
    `- Base URL: ${plan.baseUrl}`,
    `- Mode: ${plan.dryRun ? 'dry-run (plan only)' : 'execute'}`,
    `- Created: ${plan.createdAt}`,
    ``,
    `| # | Stage | Agent | Skills | MCP | Artifact | Approval gate |`,
    `|---|---|---|---|---|---|---|`,
    ...rows, ``,
  ].join('\n');
}

/** Deterministic core: verify stage artifacts, run the suite, write summary.
 *  Judgement stages (plan/explore/generate/review/triage) are performed by the
 *  LLM agents in agents/; this runner checks their artifacts exist. */
export function run(plan: RunPlan, root = process.cwd()): StageResult[] {
  const results: StageResult[] = [];
  const artifactChecks: Record<string, string> = {
    plan: `specs/${plan.target}.test-plan.md`,
    explore: `specs/${plan.target}.exploration.md`,
    generate: `tests/${plan.target}`,
  };
  for (const stage of plan.stages) {
    const check = artifactChecks[stage.id];
    if (check) {
      const ok = existsSync(join(root, check));
      results.push({ stage: stage.id, status: ok ? 'passed' : 'failed',
        detail: ok ? `artifact present: ${check}` : `MISSING artifact: ${check} (run ${stage.agent})` });
      continue;
    }
    if (stage.id === 'execute') {
      if (plan.dryRun) { results.push({ stage: stage.id, status: 'skipped', detail: 'dry-run' }); continue; }
      try {
        execSync(`npx playwright test tests/${plan.target} --project=chromium`,
          { cwd: root, stdio: 'inherit', env: { ...process.env, BASE_URL: plan.baseUrl } });
        results.push({ stage: stage.id, status: 'passed', detail: 'playwright suite green (chromium)' });
      } catch {
        results.push({ stage: stage.id, status: 'failed', detail: 'playwright suite failed; see test-results/ and run triage' });
      }
      continue;
    }
    results.push({ stage: stage.id, status: 'planned',
      detail: `${stage.agent} via MCP [${stage.mcp.join(', ')}]${stage.approvalGate ? ` — GATE: ${stage.approvalGate}` : ''}` });
  }
  const dir = join(root, 'artifacts', 'runs');
  mkdirSync(dir, { recursive: true });
  const summary = [renderPlan(plan), '## Results', '',
    ...results.map(r => `- **${r.stage}**: ${r.status} — ${r.detail}`), ''].join('\n');
  writeFileSync(join(dir, `${plan.target}-summary.md`), summary);
  writeFileSync(join(dir, `${plan.target}-plan.json`), JSON.stringify({ plan, results }, null, 2));
  return results;
}
