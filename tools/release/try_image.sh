#!/usr/bin/env bash
set -euo pipefail
image=$1
arch=$2
built=$3
version=$(tools/release/version.sh)
glibc_too="almalinux debian opensuse fedora rockylinux archlinux amazonlinux:2023 ubuntu:20.04 ubuntu:22.04 ubuntu:24.04"
targets=("linux-$arch-static")
for name in $glibc_too; do
  case $image in
    "$name"*) [ "$arch" = x64 ] && targets+=(linux-x64 linux-x64-baseline) || targets+=(linux-arm64) ;;
  esac
done
docker pull -q "$image"
for target in "${targets[@]}"; do
  mkdir -p "try/$target"
  tar -C "try/$target" --strip-components 1 -xzf "$built/discordb-$version-$target.tar.gz"
  cp tools/release/smoke.sh tools/release/invented_token.sh "try/$target/"
  echo "== $target on $image"
  docker run --rm --entrypoint sh -v "$PWD/try/$target:/try:ro" -v /etc/ssl/certs/ca-certificates.crt:/etc/ssl/certs/ca-certificates.crt:ro "$image" /try/smoke.sh /try/discordb "$version"
done
