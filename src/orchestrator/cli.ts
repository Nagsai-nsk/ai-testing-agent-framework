import { buildPlan, renderPlan, run } from './orchestrator';

const args = process.argv.slice(2);
const get = (flag: string, fallback: string) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const target = get('--target', 'saucedemo');
const baseUrl = get('--base-url', process.env.BASE_URL ?? 'https://www.saucedemo.com');
const dryRun = args.includes('--dry-run');

const plan = buildPlan(target, baseUrl, dryRun);
console.log(renderPlan(plan));
const results = run(plan);
for (const r of results) console.log(`${r.stage.padEnd(9)} ${r.status.padEnd(8)} ${r.detail}`);
console.log(`\nSummary: artifacts/runs/${target}-summary.md`);
if (results.some(r => r.status === 'failed')) process.exitCode = 1;
