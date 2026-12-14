#!/usr/bin/env bash
# Runs every staging check from the repo root and fails if any of them fails.
# Used by .github/workflows/staging-verify.yml; run it locally before pushing.
cd "$(dirname "$0")/.."
failed=()
for f in app/app.js app/data/*.js; do node --check "$f" || failed+=("node --check $f"); done
for f in verify-*.js; do node "$f" . > /tmp/check-out.log 2>&1 || { failed+=("$f"); tail -20 /tmp/check-out.log; }; done
node tools/story-check.js app/data/v3-content.js > /tmp/check-out.log 2>&1 || { failed+=("tools/story-check.js"); tail -20 /tmp/check-out.log; }
for f in dict-check-c*.js; do node "$f" . > /tmp/check-out.log 2>&1 || { failed+=("$f"); tail -20 /tmp/check-out.log; }; done
echo "verify scripts: $(ls verify-*.js | wc -l)"
if [ ${#failed[@]} -gt 0 ]; then echo "FAILED (${#failed[@]}):"; printf '  %s\n' "${failed[@]}"; exit 1; fi
echo "ALL CHECKS PASS"
