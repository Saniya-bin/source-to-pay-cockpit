#!/usr/bin/env bash
# Builds the Teams app package for the cockpit demo hosted on PMI's own web server.
# Usage: ./build-teams-app.sh https://s2p-cockpit.example.internal/
# Output: cockpit-teams-app-<host>.zip in this folder, ready for the Teams admin center.
set -euo pipefail
URL="${1:?Give the HTTPS address of the cockpit demo on the PMI web server}"
case "$URL" in https://*) ;; *) echo "The address must start with https://" >&2; exit 1 ;; esac
URL="${URL%/}/"
HOST="$(printf '%s' "$URL" | sed -E 's#^https://([^/:?]+).*#\1#')"
if ! printf '%s' "$HOST" | grep -Eq '^[A-Za-z0-9.-]+$'; then echo "Unexpected host name: $HOST" >&2; exit 1; fi
if printf '%s' "$URL" | grep -q '[#&|\\]'; then echo "The address must not contain # & | or backslashes" >&2; exit 1; fi
DIR="$(cd "$(dirname "$0")" && pwd)"
OUT="$DIR/cockpit-teams-app-$HOST.zip"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
sed -e "s#{{BASE_URL}}#$URL#g" -e "s#{{HOST}}#$HOST#g" "$DIR/manifest.template.json" > "$TMP/manifest.json"
cp "$DIR/color.png" "$DIR/outline.png" "$TMP/"
rm -f "$OUT"
if command -v zip >/dev/null 2>&1; then
  (cd "$TMP" && zip -q -X "$OUT" manifest.json color.png outline.png)
else
  (cd "$TMP" && python3 -m zipfile -c "$OUT" manifest.json color.png outline.png)
fi
echo "Built $OUT for $URL"
