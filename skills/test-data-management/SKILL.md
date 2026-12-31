---
name: test-data-management
description: Personas, fixtures and isolated, repeatable test data.
---

# Test Data Management

Personas live in `src/data/`. Each test creates/uses isolated data, never depends on another test's cart/order state, and cleans up when the app allows. Public demo credentials only in demo targets.
