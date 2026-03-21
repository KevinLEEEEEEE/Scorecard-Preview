#!/usr/bin/env bash

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

./publish.sh

echo
read -r -p "Press Enter to close..."
