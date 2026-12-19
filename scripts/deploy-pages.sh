#!/usr/bin/env bash
# Builds the static preview for GitHub Pages and pushes it to the gh-pages branch.
# The preview has no server: /api/lead is set aside during the build and the form hands leads over in WhatsApp.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
REPO="${REPO:-ogen-finansi}"
BASE="/$REPO"

mkdir -p .pages-tmp
mv app/api .pages-tmp/api
trap 'mv "$ROOT/.pages-tmp/api" "$ROOT/app/api"; rmdir "$ROOT/.pages-tmp"' EXIT

rm -rf out
PAGES=1 NEXT_PUBLIC_PREVIEW=1 NEXT_PUBLIC_BASE_PATH="$BASE" npx next build

# CSS url('/fonts/..') does not get the base path
find out -name '*.css' -exec sed -i '' "s#url(/fonts/#url($BASE/fonts/#g; s#url('/fonts/#url('$BASE/fonts/#g; s#url(\"/fonts/#url(\"$BASE/fonts/#g" {} +
touch out/.nojekyll

REMOTE="$(git remote get-url origin)"
cd out
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -qm "Preview build $(date +%Y-%m-%d)"
git push -qf "$REMOTE" gh-pages
rm -rf .git
echo "pushed to gh-pages"
