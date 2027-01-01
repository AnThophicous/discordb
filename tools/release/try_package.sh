#!/usr/bin/env bash
set -euo pipefail
kind=$1
arch=$2
built=$3
version=$(tools/release/version.sh)
[ "$arch" = x64 ] && names="amd64 x86_64" || names="arm64 aarch64"
pick() {
  for name in $names; do for file in "$built"/*"$name"*"$1"; do [ -e "$file" ] && echo "$file" && return; done; done
  echo "no $1 for $arch in $built" >&2
  return 1
}
mkdir try
cp tools/release/smoke.sh tools/release/invented_token.sh try/
inside() {
  docker run --rm -v "$PWD/try:/try:ro" -v /etc/ssl/certs/ca-certificates.crt:/etc/ssl/certs/ca-certificates.crt:ro "$1" sh -c "$2 && sh /try/smoke.sh /usr/bin/discordb $version"
}
case $kind in
  deb) cp "$(pick .deb)" try/discordb.deb; for image in debian:12-slim ubuntu:24.04; do inside "$image" "dpkg -i /try/discordb.deb"; done ;;
  rpm) cp "$(pick .rpm)" try/discordb.rpm
    inside fedora:latest "dnf install -y -q --setopt=install_weak_deps=False /try/discordb.rpm"
    inside almalinux:9 "rpm -U --nodeps /try/discordb.rpm"
    ;;
  apk) cp "$(pick .apk)" try/discordb.apk; inside alpine:3.22 "apk add --allow-untrusted --no-network --quiet /try/discordb.apk" ;;
  archlinux) cp "$(pick .pkg.tar.zst)" try/discordb.pkg.tar.zst; inside archlinux:latest "pacman -U --noconfirm /try/discordb.pkg.tar.zst" ;;
  appimage) cp "$(pick .AppImage)" try/discordb.AppImage; chmod +x try/discordb.AppImage; APPIMAGE_EXTRACT_AND_RUN=1 sh tools/release/smoke.sh "$PWD/try/discordb.AppImage" "$version" ;;
esac
