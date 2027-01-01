#!/usr/bin/env bash
set -euo pipefail
target=$1
built=$2
version=$(tools/release/version.sh)
here=$PWD
invented=$(sh tools/release/invented_token.sh)
[ "$RUNNER_OS" = Windows ] && here=/$(pwd -W)
case $target in
  windows-*) 7z x -bso0 "$built/discordb-$version-$target.zip"; bin=$PWD/discordb-$version-$target/discordb.exe ;;
  *) tar -xzf "$built/discordb-$version-$target.tar.gz"; bin=$PWD/discordb-$version-$target/discordb ;;
esac
git tag -f "v$version" > /dev/null
work=$(mktemp -d)
cd "$work"
"$bin" new "My bot" --no-token --no-git --no-fetch --library "file://$here@v$version"
cd "My bot"
"$bin" add form report
"$bin" build
DISCORDB_TASK=describe .discordb/bot | grep '"version"'
"$bin" build
DISCORD_TOKEN=$invented "$bin" doctor || true
DISCORD_TOKEN=$invented "$bin" deploy
case $RUNNER_OS in
  Linux) systemd-analyze verify deploy/my_bot.service ;;
  macOS) plutil -lint deploy/discordb.my_bot.plist ;;
  Windows)
    MSYS_NO_PATHCONV=1 schtasks /create /tn my_bot /xml deploy/my_bot.xml
    MSYS_NO_PATHCONV=1 schtasks /delete /tn my_bot /f
    ;;
esac
