# Hadori

**Hadori** (刃取り) — polish that makes the live hamon visible. Daily
user-side UI and CLI checks against apps that are already serving.

Not a code review. [Sayagaki](https://github.com/DataKnifeAI/sayagaki)
stays the fast written appraisal. This suite is slower and runs on a
schedule against live nprd HTTPS (LAN, not GitHub-hosted).

## First slice

Sayagaki:

- `GET /healthz` is `{"ok": true}`
- `/admin` still has the public chrome (heading + Sign in)
- `POST /v1/review` with `gates_only` when `SAYAGAKI_SMOKE_TOKEN` is set
  (skip if unset — never a scout round)

## Run

```bash
npm ci
npx playwright install chromium
SAYAGAKI_URL=https://sayagaki.dataknife.net npx playwright test
```

GitHub Actions: `.github/workflows/daily.yml` (`cron: 0 8 * * *` UTC and
`workflow_dispatch`). Runner is the nprd ARC scale set `dkai-nprd` (override
with repo variable `HADORI_RUNNER`). Do not use `ubuntu-latest` — those
hosts cannot resolve internal `*.dataknife.net`. Failures open a GitHub
issue. `review.yml` is the Sayagaki stamp (empty `wait_for` — not Daily).
No kubeconfig in this repo.

## Secrets

Mint a **smoke** review token on Sayagaki. Store it as repo secret
`SAYAGAKI_SMOKE_TOKEN`. Do not reuse the laptop MCP token or the GitHub
org review token.

## License

Apache-2.0 · DataKnifeAI
