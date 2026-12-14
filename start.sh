#!/usr/bin/env sh
# Starts Nijugen and opens it in the browser. Press Ctrl+C (or close this window) to stop it.
cd "$(dirname "$0")" || exit 1

# Port: an environment value wins, then .env, then 3001
if [ -z "$PORT" ] && [ -f .env ]; then
  PORT=$(grep -E '^PORT=' .env | tail -1 | cut -d= -f2 | tr -d '\r "')
fi
PORT=${PORT:-3001}
URL="http://localhost:$PORT"
HEALTH="http://127.0.0.1:$PORT/api/health"

open_browser() {
  [ -n "$NJ_NO_BROWSER" ] && return
  if command -v open >/dev/null 2>&1; then open "$URL"
  elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL" >/dev/null 2>&1
  fi
}

fail() {
  echo
  echo "Something went wrong. The message above says what."
  echo "If another program is using port $PORT, set a different PORT in a file named .env"
  exit 1
}

if ! command -v bun >/dev/null 2>&1; then
  echo "Nijugen needs a free program called Bun to run. Install it from https://bun.sh, then run this again."
  exit 1
fi

# Already running? Just open it
if curl -s -f "$HEALTH" 2>/dev/null | grep -q Nijugen; then
  echo "Nijugen is already running at $URL"
  open_browser
  exit 0
fi

if [ ! -d node_modules ]; then
  echo "First start: getting things ready. This takes a minute..."
  bun install > install.log 2>&1 || { cat install.log; fail; }
  rm -f install.log
fi

echo "Preparing Nijugen..."
bun run build > build.log 2>&1 || { cat build.log; fail; }
rm -f build.log

# Opens the browser once the site answers
(
  i=0
  while [ "$i" -lt 40 ]; do
    if curl -s -f "$HEALTH" >/dev/null 2>&1; then open_browser; break; fi
    i=$((i + 1)); sleep 0.5
  done
) &

echo
echo "Nijugen is starting at $URL"
echo "Keep this window open while you use it. Press Ctrl+C to stop Nijugen."
echo
bun server/index.js || fail
