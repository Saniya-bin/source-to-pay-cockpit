#!/bin/sh
if curl -s http://127.0.0.1:4200/ > /dev/null; then
  exit 0
fi
cd "$(dirname "$0")"
npx ng serve --host 0.0.0.0 --port 4200 > dev.log 2>&1 &
