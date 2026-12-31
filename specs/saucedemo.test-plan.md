# Test Plan — SauceDemo (Swag Labs)

- **Target:** https://www.saucedemo.com (public practice store, safe for automation)
- **Scope:** login/personas, inventory + sorting, product detail, cart,
  checkout (validation, totals/tax, cancel paths), menu/logout, footer.
- **Out of scope:** real payments, backend APIs (none exposed), visual-user pixel diffs.
- **Personas:** standard (happy path), locked_out (rejected), problem / error /
  visual / performance_glitch (login smoke; known-defect behaviour documented,
  not asserted as correct).
- **Risks:** money math (subtotal + 8% tax), cart badge state, validation order,
  session guard on protected pages, slow persona flakiness (marked slow).

| ID | Scenario | Priority | Type |
|---|---|---|---|
| TC-LOGIN-01..09 | valid, locked, wrong/unknown, empty fields, personas, guard, error dismiss | P0/P1 | smoke/regression |
| TC-INV-01..05 | catalogue, sort x4, badge add/remove, product detail | P0/P1 | smoke/regression |
| TC-CART-01..05 | list, remove, continue shopping, empty, reset state | P0/P1 | smoke/regression |
| TC-CHK-01..06 | purchase+totals, field validation, cancels, buy-all totals | P0/P1 | smoke/regression |
| TC-E2E-01..03 | full journey + logout, menu, footer | P0/P1 | smoke/regression |

**Entry:** site reachable, demo credentials known. **Exit:** smoke green on
Chromium, regression green on Chromium/Firefox/WebKit/mobile in CI, failures
triaged (defect vs test vs flake) with evidence.
