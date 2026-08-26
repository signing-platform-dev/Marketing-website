#!/usr/bin/env bash
set -euo pipefail

EXPECTED_SHA="${EXPECTED_SHA:-}"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "STOP: working tree is not clean"
  git status --short
  exit 1
fi

git fetch origin main
git checkout main
git pull --ff-only origin main

if [[ -n "$EXPECTED_SHA" && "$(git rev-parse HEAD)" != "$EXPECTED_SHA" ]]; then
  echo "STOP: main does not match EXPECTED_SHA"
  echo "Expected: $EXPECTED_SHA"
  echo "Actual:   $(git rev-parse HEAD)"
  exit 1
fi

npm ci
npm run lint
npm run typecheck
npm test
npm run build

sudo systemctl restart signy-marketing
sudo systemctl --no-pager --full status signy-marketing

curl --fail --silent --show-error --max-time 15 \
  http://127.0.0.1:3010/marketing >/dev/null

echo "EC2 marketing service smoke check passed at /marketing"
