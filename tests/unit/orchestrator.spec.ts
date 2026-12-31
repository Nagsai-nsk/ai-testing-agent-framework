import { test, expect } from '@playwright/test';
import { buildPlan, renderPlan } from '../../src/orchestrator/orchestrator';
import { PIPELINE } from '../../src/orchestrator/agents';
import { toCents, taxCents } from '../../src/utils/money';

test.describe('orchestrator pipeline @regression', () => {
  test('stages run plan -> explore -> generate -> execute, triage before heal', () => {
    const ids = PIPELINE.map(s => s.id);
    expect(ids.slice(0, 4)).toEqual(['plan', 'explore', 'generate', 'execute']);
    expect(ids.indexOf('triage')).toBeLessThan(ids.indexOf('heal'));
  });
  test('external actions carry approval gates', () => {
    for (const s of PIPELINE.filter(s => s.mcp.includes('atlassian') && s.id === 'triage'))
      expect(s.approvalGate).toBeTruthy();
  });
  test('plan renders target artifacts', () => {
    const md = renderPlan(buildPlan('saucedemo', 'https://www.saucedemo.com', true));
    expect(md).toContain('specs/saucedemo.test-plan.md');
    expect(md).toContain('agents/triage.md');
  });
});

test.describe('money utils @regression', () => {
  test('parses and taxes in cents', () => {
    expect(toCents('Item total: $39.98')).toBe(3998);
    expect(taxCents(3998)).toBe(320);
    expect(3998 + taxCents(3998)).toBe(4318);
  });
});
