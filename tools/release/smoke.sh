#!/bin/sh
set -eu
bin=$1
wanted=$2
invented=$(sh "$(dirname "$0")/invented_token.sh")
work=$(mktemp -d)
cd "$work"
"$bin" --version | grep -F "$wanted"
"$bin" explain 50013 | grep -q "permission"
"$bin" new "My bot" --no-token --no-git --no-fetch > /dev/null
cd "My bot"
"$bin" add command tidy-up > /dev/null
test -f src/commands/tidy_up.blood
mkdir -p deep/folder
said=$(cd deep/folder && printf '%s\n' "$invented" | "$bin" token 2>&1 || true)
case $said in
  *"Discord doesn't accept this token"*) echo "Discord answered" ;;
  *) echo "$said"; exit 1 ;;
esac
