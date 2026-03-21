#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT_DIR"

if ! command -v git >/dev/null 2>&1; then
  echo "git is required but was not found."
  exit 1
fi

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "This folder is not a git repository."
  exit 1
fi

if [[ -n "${1-}" ]]; then
  COMMIT_MESSAGE="$1"
else
  TIMESTAMP="$(date '+%Y-%m-%d %H:%M:%S')"
  COMMIT_MESSAGE="publish update ${TIMESTAMP}"
fi

git add .

if git diff --cached --quiet; then
  echo "No changes to publish."
  echo "Preview: https://kevinleeeeeee.github.io/Scorecard-Preview/"
  exit 0
fi

git commit -m "$COMMIT_MESSAGE"
git push

echo
echo "Publish complete."
echo "Repo: https://github.com/KevinLEEEEEEE/Scorecard-Preview"
echo "Preview: https://kevinleeeeeee.github.io/Scorecard-Preview/"
