#!/bin/sh
sed -n 's/.*VERSION: str = "\(.*\)".*/\1/p' "$(dirname "$0")/../../src/rest/request.blood"
