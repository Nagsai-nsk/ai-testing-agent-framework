---
name: locator-strategy
description: Choosing stable locators and self-healing broken ones safely.
---

# Locator Strategy

Priority: `data-test` > role+name > label > placeholder > text > CSS. Scope locators inside their card/section. Heal only after live re-exploration proves the UI changed; keep the assertion identical.
