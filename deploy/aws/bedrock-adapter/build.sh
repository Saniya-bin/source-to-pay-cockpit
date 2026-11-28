#!/usr/bin/env bash
# Builds function.zip for the Lambda (Node.js 20 or later runtime, handler index.handler).
set -euo pipefail
cd "$(dirname "$0")"
npm install --omit=dev
rm -f function.zip
zip -qr function.zip index.mjs package.json node_modules
echo "Built $(pwd)/function.zip"
