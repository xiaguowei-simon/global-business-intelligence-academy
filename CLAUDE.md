# Project Rules

Run `bash scripts/check.sh` to verify changes. CI runs the exact same script on every PR.

## What you cannot see from the code

- This app is deployed to GitHub Pages under `/global-business-intelligence-academy/` using Vite `base: process.env.VITE_BASE || './'` and `HashRouter`; keep all asset and manifest paths relative (`./...`) so subpath hosting never 404s.
- All company profiles must remain strictly factual: never fabricate unverified financial metrics; mark non-public/private entities or undisclosed segment metrics explicitly with fiscal year and source attribution.
- Do not modify `scripts/check.sh`, `.claude/hooks/`, `.claude/settings.json`, or `tests/acceptance/` to make a failing check pass; if a check appears wrong, stop and report why.
- Keep user data migrations backwards-compatible for existing `localStorage` key `gbi_academy_workspace_v1`, because there is no server database to backfill from.
