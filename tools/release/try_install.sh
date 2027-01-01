#!/usr/bin/env bash
set -euo pipefail
version=$(tools/release/version.sh)
mkdir -p served
find built -type f -exec cp {} served/ \;
sums=$(command -v sha256sum || echo "shasum -a 256")
(cd served && $sums -- * > ../sums && mv ../sums SHA256SUMS.txt)
for script in install.sh install.ps1; do sed "s/@version@/$version/g" "site/$script" > "served/$script"; done
python=$(command -v python3 || command -v python)
"$python" -m http.server 8391 --bind 127.0.0.1 --directory served > /dev/null 2>&1 &
server=$!
trap 'kill $server' EXIT
sleep 3
export DISCORDB_FROM=http://127.0.0.1:8391 DISCORDB_TO="$PWD/put here"
case $(uname -s) in
  Linux | Darwin)
    curl -fsSL "$DISCORDB_FROM/install.sh" | sh
    "$DISCORDB_TO/discordb" --version | grep -F "$version"
    curl -fsSL "$DISCORDB_FROM/install.sh" | sh
    ;;
  *)
    DISCORDB_TO=$(cygpath -w "$DISCORDB_TO")
    for shell in powershell pwsh; do "$shell" -NoProfile -ExecutionPolicy Bypass -Command "irm $DISCORDB_FROM/install.ps1 | iex; discordb --version"; done
    "$(cygpath "$DISCORDB_TO")/discordb.exe" --version | grep -F "$version"
    ;;
esac
if [ "$(uname -s)" = Linux ]; then
  for image in alpine:3.22 debian:13-slim; do
    need=""; [ "$image" = debian:13-slim ] && need="apt-get update -qq && apt-get install -y -qq wget > /dev/null &&"
    docker run --rm --network host -e DISCORDB_FROM="$DISCORDB_FROM" -v "$PWD/served/install.sh:/install.sh:ro" "$image" sh -c "$need sh /install.sh && /root/.local/bin/discordb --version"
  done
  for file in served/*-static.tar.gz; do echo broken >> "$file"; done
  if DISCORDB_TO="$PWD/other" sh served/install.sh; then echo "a broken file was installed"; exit 1; fi
  test ! -e other
fi
