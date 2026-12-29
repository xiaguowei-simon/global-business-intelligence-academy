---
name: verify
description: Run and verify Global Business Intelligence Academy from a fresh state before opening a PR.
---

# Verify

1. Run the deterministic verification script:
   ```bash
   bash scripts/check.sh
   ```
2. Start the built preview server locally:
   ```bash
   npx vite preview --host 127.0.0.1 --port 4173
   ```
3. Verify the rendered entry and one negative/empty path:
   - Fetch `http://127.0.0.1:4173/` and confirm HTTP 200 with `<title>Global Business Intelligence Academy`.
   - Confirm zero uncaught errors on `/#/companies`, `/#/company/apple`, `/#/compare`, `/#/courses`, and `/#/workspace`.
   - Verify invalid company route `/#/company/does-not-exist` renders the graceful empty-state fallback instead of crashing.
4. Stop the preview server cleanly and report exact observed outputs.
