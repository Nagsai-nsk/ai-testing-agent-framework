---
name: failure-triage
description: Classifying failures: defect vs test bug vs flake vs environment.
---

# Failure Triage

Read the error + trace before classifying. Product defect: app behaviour wrong. Test defect: locator/assertion wrong. Flake: passes on retry with timing evidence. Environment: site/network/CI down. Attach evidence to every classification.
