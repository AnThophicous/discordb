#!/bin/sh
letters() { printf "%$1s" "" | tr " " A; }
printf '%s.%s.%s\n' "$(printf '123456789012345678' | base64)" "$(letters 6)" "$(letters 38)"
