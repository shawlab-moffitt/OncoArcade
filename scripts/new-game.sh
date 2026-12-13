#!/usr/bin/env bash
# Create a new OncoArcade game from the template.
# Usage: scripts/new-game.sh <slug> "<Title>" [emoji]
#   e.g. scripts/new-game.sh tumor-microenvironment "Tumor Microenvironment" 🦠
set -euo pipefail
cd "$(dirname "$0")/.."
slug="${1:-}"; title="${2:-}"; emoji="${3:-🎮}"
if [[ -z "$slug" || -z "$title" ]]; then echo 'Usage: scripts/new-game.sh <slug> "<Title>" [emoji]'; exit 1; fi
if [[ ! "$slug" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]]; then echo "Slug must be lowercase-with-dashes, e.g. tumor-microenvironment"; exit 1; fi
dest="games/$slug"
if [[ -e "$dest" ]]; then echo "$dest already exists"; exit 1; fi
mkdir -p "$dest"
for f in index.html README.md; do
  sed -e "s|__SLUG__|$slug|g" -e "s|__TITLE__|$title|g" -e "s|__EMOJI__|$emoji|g" "games/_template/$f" > "$dest/$f"
done
cat <<MSG
Created $dest/
Next steps:
  1. Build your game in $dest/index.html
  2. Add this entry to games.js:
  {
    id: "$slug",
    title: "$title",
    emoji: "$emoji",
    tagline: "One sentence about what players learn.",
    topics: ["Cancer biology"],
    level: "Intro",
    minutes: 15,
    status: "live",
    added: "$(date +%F)"
  },
  3. Run: node scripts/check-games.mjs
MSG
