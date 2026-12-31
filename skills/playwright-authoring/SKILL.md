---
name: playwright-authoring
description: Writing robust Playwright TypeScript tests and Page Objects.
---

# Playwright Authoring

Use fixtures from `src/fixtures/test.ts`, Page Objects from `src/pages/`, web-first assertions (`expect(locator).toBeVisible()`), `test.step` for long flows, tags `@smoke`/`@regression`. No `waitForTimeout`, no shared mutable state between tests.
