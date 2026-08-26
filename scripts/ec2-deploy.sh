#!/usr/bin/env bash
set -euo pipefail

EXPECTED_SHA="${EXPECTED_SHA:-}"
ENV_FILE="${ENV_FILE:-/etc/signy/marketing.env}"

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

if [[ ! -r "$ENV_FILE" ]]; then
  echo "STOP: environment file is missing or unreadable: $ENV_FILE"
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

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
