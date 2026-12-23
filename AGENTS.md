# Agent instructions

Hadori is the daily live UI/CLI sweep. Keep Sayagaki's review loop
unchanged.

Follow org defaults: https://github.com/DataKnifeAI/.github/blob/main/AGENTS.md
Shared skills: https://github.com/DataKnifeAI/agent-skills

Do not add vendor-only instruction files (`CLAUDE.md`, `.cursorrules`, Copilot
copies, Cursor `.mdc`).

## This repository

- Journeys live here, not in sayagaki or sunobe.
- Do not add `review.yml` or attach this suite to product `wait_for`.
- Playwright on nprd ARC (`dkai-nprd`, or `vars.HADORI_RUNNER`). Not
  GitHub-hosted `ubuntu-latest` — live apps are 192.168.14.x.
- Hit live HTTPS (`https://sayagaki.dataknife.net`, later Bolster).
- Do not put nprd kubeconfig or API keys in git.
- Do not commit `.env`, smoke tokens, or Playwright traces.
- CLI smoke is `gates_only` only — never a hosted scout round.
- Expand to another app only after the Sayagaki daily job is boring.
