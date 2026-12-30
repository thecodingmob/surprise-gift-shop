#!/usr/bin/env bash
# Usage: bash scripts/bump-asset-version.sh <new-version>
# Example: bash scripts/bump-asset-version.sh 20251226a
# Rewrites ?v=... on every local assets/ and data/ JS/CSS/SVG reference
# in the top-level HTML pages so phones fetch fresh files after a deploy.
set -euo pipefail
version="${1:?Pass a new version, e.g. bash scripts/bump-asset-version.sh 20251226a}"
cd "$(dirname "$0")/.."
node scripts/build-assets.js
python3 - "$version" <<'PY'
import pathlib, re, sys
version = sys.argv[1]
if not re.fullmatch(r"[A-Za-z0-9._-]+", version):
    raise SystemExit("Version may contain only letters, numbers, dot, dash, underscore")
for page in pathlib.Path(".").glob("*.html"):
    text = page.read_text()
    updated = re.sub(
        r'((?:src|href)="/?(?:assets|data)/[^"]+?\.(?:js|css|svg))(?:\?v=[^"]*)?"',
        r"\1?v=" + version + '"',
        text,
    )
    updated = re.sub(
        r'(<meta name="surprise-version" content=")[^"]*(")',
        lambda m: m.group(1) + version + m.group(2),
        updated,
    )
    if updated != text:
        page.write_text(updated)
        print("updated", page)
pathlib.Path("version.json").write_text('{"version": "' + version + '"}\n')
print("updated version.json")
PY
echo "Asset version set to $version. Commit and push the HTML changes."
