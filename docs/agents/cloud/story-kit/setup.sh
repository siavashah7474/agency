#!/usr/bin/env bash
# Installs what render.mjs needs, outside the repository. Takes a few seconds.
set -e
D="${STORY_KIT:-${TMPDIR:-/tmp}/story-kit}"
mkdir -p "$D" && cd "$D"
[ -f package.json ] || echo '{"private":true}' > package.json
npm i --no-audit --no-fund --silent playwright-core@1.66.1 sharp@0.35.6 @fontsource/inter@5 @fontsource/space-grotesk@5
echo "ready: $D"
