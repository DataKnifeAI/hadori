#!/usr/bin/env bash
set -euo pipefail
# Open one daily-failure issue. Do not stamp Sayagaki.
TITLE="Daily sweep failed ($(date -u +%Y-%m-%d))"
if [ "$(gh issue list --state open --label daily --search "Daily sweep failed" --json number --jq 'length')" != "0" ]; then
  echo "open daily issue already exists"
  exit 0
fi
gh label create daily --description "Hadori daily sweep" --color "6B4F3A" >/dev/null 2>&1 || true
gh issue create --title "$TITLE" --label daily --body "$(cat <<EOF
The scheduled Hadori sweep failed.

- Workflow: ${GITHUB_SERVER_URL:-https://github.com}/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}
- Not a Sayagaki review. Do not \`@sayagaki review\`.

Check the Playwright report artifact on that run.
EOF
)"
