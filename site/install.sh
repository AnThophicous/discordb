#!/bin/sh
set -eu

version=@version@
from=${DISCORDB_FROM:-https://github.com/AnThophicous/discordb/releases/download/v$version}
to=${DISCORDB_TO:-$HOME/.local/bin}

stop() {
  echo "discordb: $1" >&2
  exit 1
}

case "$(uname -s)/$(uname -m)" in
  Linux/x86_64 | Linux/amd64) target=linux-x64-static ;;
  Linux/aarch64 | Linux/arm64) target=linux-arm64-static ;;
  Darwin/*)
    mac=$(sw_vers -productVersion)
    [ "${mac%%.*}" -ge 26 ] || stop "it needs macOS 26 or later, and this is macOS $mac"
    target=macos-universal
    ;;
  MINGW* | MSYS* | CYGWIN*) stop "on Windows, run this in PowerShell: irm https://anthophicous.github.io/discordb/install.ps1 | iex" ;;
  *) stop "there is no file for $(uname -s) on $(uname -m). See https://anthophicous.github.io/discordb/docs/computers.html" ;;
esac

if [ "$(uname -o 2> /dev/null || true)" = Android ]; then
  stop "there is no file for Android. In Termux, install a Linux with proot-distro and run this inside it"
fi

fetch() {
  if command -v curl > /dev/null 2>&1; then
    curl -fsSL "$1" -o "$2"
  elif command -v wget > /dev/null 2>&1; then
    wget -q "$1" -O "$2"
  else
    stop "it needs curl or wget to download"
  fi
}

sum() {
  if command -v sha256sum > /dev/null 2>&1; then
    sha256sum "$1" | cut -d ' ' -f 1
  else
    shasum -a 256 "$1" | cut -d ' ' -f 1
  fi
}

name=discordb-$version-$target
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

echo "Downloading discordb $version ($target)"
fetch "$from/$name.tar.gz" "$work/$name.tar.gz" || stop "the download failed: $from/$name.tar.gz"
fetch "$from/SHA256SUMS.txt" "$work/sums" || stop "the download failed: $from/SHA256SUMS.txt"
wanted=$(grep " [*]*$name.tar.gz\$" "$work/sums" | cut -d ' ' -f 1)
[ -n "$wanted" ] && [ "$(sum "$work/$name.tar.gz")" = "$wanted" ] || stop "the file arrived different from the one that was published, so it wasn't installed"

tar -C "$work" -xzf "$work/$name.tar.gz"
mkdir -p "$to"
cp "$work/$name/discordb" "$to/.discordb-new"
chmod 755 "$to/.discordb-new"
mv -f "$to/.discordb-new" "$to/discordb"
"$to/discordb" --version > /dev/null || stop "it was installed in $to, but it doesn't start here"

echo "Installed in $to/discordb"
case ":$PATH:" in
  *":$to:"*) echo 'Now: discordb new "My bot"' ;;
  *) echo "Put this folder in your PATH to use it from anywhere:"; echo "  export PATH=\"$to:\$PATH\"" ;;
esac
