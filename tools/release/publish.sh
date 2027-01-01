#!/usr/bin/env bash
set -euo pipefail
dist=$1
tag=$2
version=$(tools/release/version.sh)
[ "$tag" = "v$version" ] || { echo "the tag is $tag and the code says $version"; exit 1; }
(cd "$dist" && sha256sum -- * > SHA256SUMS.txt && cat SHA256SUMS.txt)
awk -v version="$version" '$0 == "## " version { inside = 1; next } /^## / { inside = 0 } inside' CHANGELOG.md > notes.md
cat tools/release/downloads.md >> notes.md
sed -i "s/@version@/$version/g" notes.md
if gh release view "$tag" > /dev/null 2>&1; then
  gh release upload "$tag" "$dist"/* --clobber
else
  gh release create "$tag" "$dist"/* --title "discordb $version" --notes-file notes.md --prerelease --verify-tag
fi
