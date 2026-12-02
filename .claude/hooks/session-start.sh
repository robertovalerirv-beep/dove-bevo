#!/bin/bash
# SessionStart hook: every push goes through .githooks/pre-push (npm run verify), and in a
# cloud session verify finds what it needs (dependencies, Chromium and WebKit).
# Without it a session that never ran ./init.sh pushes with no local check at all.
set -euo pipefail

cd "${CLAUDE_PROJECT_DIR:-.}"

# Every session, local or cloud: the same gate that init.sh turns on.
git config core.hooksPath .githooks

# The installs below are for Claude Code cloud sessions only.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

# The feature-list guard of verify compares docs/feature_list.json with the spec-approved-* tags,
# which a cloud checkout does not fetch.
git fetch --quiet --no-tags origin 'refs/tags/spec-approved-*:refs/tags/spec-approved-*'

# Dependencies: only when this script, package.json or the lockfile changed since the last
# successful install. npm ci never rewrites package-lock.json (it is changed only on purpose).
hashes=node_modules/.session-start.sha256
if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  rm -f "$hashes"
  npm ci --no-audit --no-fund
  sha256sum .claude/hooks/session-start.sh package.json package-lock.json > "$hashes"
fi

# Fonts as on the Ubuntu runner of CI: the cloud image maps sans-serif to Inter, and the
# mobile app (system font stack) then wraps differently at 320 px than in CI.
fcdir="$HOME/.config/fontconfig"
fcconf='<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <alias binding="strong"><family>sans-serif</family><prefer><family>DejaVu Sans</family></prefer></alias>
  <alias binding="strong"><family>serif</family><prefer><family>DejaVu Serif</family></prefer></alias>
  <alias binding="strong"><family>monospace</family><prefer><family>DejaVu Sans Mono</family></prefer></alias>
</fontconfig>'
if [ "$(cat "$fcdir/fonts.conf" 2>/dev/null)" != "$fcconf" ]; then
  mkdir -p "$fcdir"
  printf '%s\n' "$fcconf" > "$fcdir/fonts.conf"
fi

# Browsers for the e2e step of verify: system libraries first, then Chromium and WebKit.
# Once per Playwright version; the marker lives next to the browsers it describes.
pwdir="${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}"
pwmark="$pwdir/.dove-bevo-browsers-$(node -p "require('@playwright/test/package.json').version")"
if [ ! -f "$pwmark" ]; then
  npx playwright install-deps chromium webkit
  npx playwright install webkit chromium-headless-shell
  mkdir -p "$pwdir"
  touch "$pwmark"
fi
