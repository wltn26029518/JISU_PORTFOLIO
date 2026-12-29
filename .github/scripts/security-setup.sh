#!/usr/bin/env bash
# Gets the pinned copy of cloudflare/security-audit-skill and installs the commit hook.
# Run it once after cloning, and again when the hook or one of its scripts changes.
# --tool-only: do not install the hook.
# CI runs it too, so this is the only place with the version.
set -euo pipefail
repo=https://github.com/cloudflare/security-audit-skill
ref=ff8913ca900023b4b50b7d0db54fb9c321d7d29f
cd "$(git rev-parse --show-toplevel)"
# Inside .git, where no branch can put a file.
dir=$(git rev-parse --absolute-git-dir)/security-audit-skill

# The .git test matters: without it git would answer for this repository.
if [[ ! -d $dir/.git || "$(git -C "$dir" rev-parse HEAD 2>/dev/null)" != "$ref" ]]; then
  mkdir -p "$dir"
  git -C "$dir" init -q
  git -C "$dir" fetch -q --depth 1 "$repo" "$ref"
  git -C "$dir" checkout -q --force --detach "$ref"
fi

if [[ ${1:-} != --tool-only ]]; then
  # Copies, not core.hooksPath: a branch that you only check out must not change what runs here.
  hooks=$(git rev-parse --git-path hooks)
  mkdir -p "$hooks"
  cp .githooks/pre-commit .github/scripts/check-secrets.cjs .github/scripts/security-setup.sh "$hooks/"
  chmod +x "$hooks/pre-commit"
fi
echo "보안 점검 준비 완료 (${ref:0:7})"
