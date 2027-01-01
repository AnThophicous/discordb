#!/usr/bin/env bash
set -euo pipefail
arch=$1
tls=5.19.0-1
blood=$(sed -n 's/.*toolchain: "\(.*\)".*/\1/p' workspace.blood)
git clone --quiet --depth 1 --branch "v$tls" https://github.com/anomalyco/awslc "$RUNNER_TEMP/awslc"
docker run --rm -v "$RUNNER_TEMP/awslc:/awslc" -w /awslc alpine:3.22 sh -c "
  apk add --no-cache bash binutils build-base cmake git go linux-headers ninja perl python3 > /dev/null
  git config --global --add safe.directory '*'
  python3 scripts/build.py --target linux-$arch
  chmod -R a+rwX ."
mkdir "$RUNNER_TEMP/library"
tar -C "$RUNNER_TEMP/library" --strip-components 1 -xzf "$RUNNER_TEMP/awslc/dist/awslc-$tls-linux-$arch.tar.gz"
git clone --quiet --depth 1 --branch "v$blood" --filter=blob:none --sparse https://github.com/anomalyco/blood "$RUNNER_TEMP/blood-source"
git -C "$RUNNER_TEMP/blood-source" sparse-checkout set pkg/tls/awslc
python3 tools/release/vendor_tls.py . "$RUNNER_TEMP/blood-source/pkg/tls/awslc" "$RUNNER_TEMP/library"
rm package.lock
blood pkg lock
