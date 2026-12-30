#!/bin/bash
input=$(cat)
[ "$(echo "$input" | jq -r '.stop_hook_active // false')" = "true" ] && exit 0

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

cd "$(git rev-parse --show-toplevel)" || exit 0
[ -n "$(git status --porcelain -- . ':(exclude)docs')" ] || exit 0

output=$( (npm run typecheck && npm run lint && npm test) 2>&1 )
status=$?

if [ $status -ne 0 ]; then
  echo "Typecheck, lint or tests failed. Fix these before finishing:" >&2
  echo "$output" | tail -40 >&2
  exit 2
fi
exit 0
