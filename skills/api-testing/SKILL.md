---
name: api-testing
description: API contract, auth and negative testing with Playwright request.
---

# Api Testing

Use `request` fixture; assert status, schema shape and key fields, not whole payloads. Cover 401/403, validation 4xx, pagination/boundaries. Never run destructive calls against shared/prod data.
