#!/bin/bash
file=$(jq -r '.tool_input.file_path // empty')
root=$(git rev-parse --show-toplevel 2>/dev/null)

[ -n "$file" ] && [ -n "$root" ] || exit 0
case "$file" in "$root"/*) ;; *) exit 0 ;; esac
[ -f "$file" ] || exit 0

cd "$root" && npx prettier --write --ignore-unknown "$file" >/dev/null 2>&1
exit 0
