#!/usr/bin/env bash
set -euo pipefail
bin=$1
target=$2
version=$(tools/release/version.sh)
name=discordb-$version-$target
mkdir -p dist "$RUNNER_TEMP/$name"
cp "$bin" LICENSE NOTICE README.md "$RUNNER_TEMP/$name/"
case $target in
  windows-*) (cd "$RUNNER_TEMP" && 7z a -bso0 "$name.zip" "$name") && mv "$RUNNER_TEMP/$name.zip" dist/ ;;
  *) tar -C "$RUNNER_TEMP" -czf "dist/$name.tar.gz" "$name" ;;
esac
ls -l dist
