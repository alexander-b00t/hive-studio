#!/usr/bin/env bash
# Deploy Hive Studio dist -> GitHub Pages (alexander-b00t/hive-studio, gh-pages branch).
# Pages source = gh-pages branch root; main = source. Adds .nojekyll so _astro/ serves.
# Usage: bash scripts/deploy-pages.sh [DIST_DIR] [COMMIT_MSG]
# Native git needs C:/-style paths; bash builtins (cd/cp) accept MSYS paths.
set -euo pipefail

REPO="alexander-b00t/hive-studio"
LIVE="https://alexander-b00t.github.io/hive-studio/"
DIST="${1:-dist}"
MSG="${2:-deploy: full site $(date +%Y-%m-%d_%H:%M)}"
SCRATCH="C:/Users/DELL/AppData/Local/hermes/cache/scratch/hive-deploy"
STAGE="$SCRATCH/repo"

# clean-checkout support: node_modules/dist are gitignored — install + build if absent
SRC_DIR="$(cd "$(dirname "$0")/.." && pwd)"
[ -d "$SRC_DIR/node_modules" ] || (cd "$SRC_DIR" && npm install --no-audit --no-fund)
[ -f "$DIST/index.html" ] || (cd "$SRC_DIR" && npm run build)

echo "== snapshot dist =="
# freeze a copy so a concurrent rebuild cannot race the deploy
SNAP="$SCRATCH/dist-snapshot"
rm -rf "$SNAP"; mkdir -p "$SCRATCH"
cp -r "$DIST" "$SNAP"
touch "$SNAP/.nojekyll"   # Jekyll must not strip _astro/
test -f "$SNAP/index.html" || { echo "FATAL: no index.html in dist"; exit 1; }

echo "== clone repo =="
rm -rf "$STAGE"
git clone --depth 1 --branch gh-pages "https://github.com/$REPO.git" "$STAGE"
cd "$STAGE"
git config user.email "xander.track89@gmail.com"
git config user.name "Hive Studio Deploy"

echo "== sync dist -> repo root (preserve .git) =="
find . -maxdepth 1 -not -name '.git' -not -name '.' -exec rm -rf {} +
cp -r "$SNAP"/. .
touch .nojekyll

echo "== commit + push =="
git add -A
if git diff --cached --quiet; then
  echo "no changes to deploy"
else
  git commit -m "$MSG"
  git push origin HEAD:gh-pages
fi
TAG="deploy-$(date +%Y%m%d-%H%M)"
git tag "$TAG" 2>/dev/null || true
git push origin "$TAG" 2>/dev/null || true
echo "tag=$TAG"

echo "== verify live (poll up to ~3 min) =="
ok=0
for i in $(seq 1 18); do
  sleep 10
  code=$(curl -sS -o NUL -w '%{http_code}' "$LIVE" 2>/dev/null || echo 000)
  ru=$(curl -sS -o NUL -w '%{http_code}' "${LIVE}ru/" 2>/dev/null || echo 000)
  echo "poll $i: index=$code ru=$ru"
  if [ "$code" = "200" ] && [ "$ru" = "200" ]; then ok=1; break; fi
done
# asset check: pick a current _astro js and confirm 200
JS=$(ls "$SNAP"/_astro/*.js 2>/dev/null | head -1 | xargs -r basename)
acode=$(curl -sS -o NUL -w '%{http_code}' "${LIVE}_astro/$JS" 2>/dev/null || echo 000)
echo "asset $JS -> $acode"
if [ "$ok" = "1" ] && [ "$acode" = "200" ]; then
  echo "DEPLOY-OK live=$LIVE tag=$TAG"
else
  echo "DEPLOY-VERIFY-INCOMPLETE index=$code ru=$ru asset=$acode (Pages may still be building; re-check)"
fi