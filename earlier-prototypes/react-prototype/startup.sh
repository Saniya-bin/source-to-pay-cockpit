#!/bin/sh
if curl -s http://127.0.0.1:8080/ > /dev/null; then
  exit 0
fi
cd "$(dirname "$0")"
npm run dev -- --host 0.0.0.0 --port 8080 > dev.log 2>&1 &
