#!/usr/bin/env bash
# Сборка статики Mini App в dist/ для Telegram Serverless.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist
mkdir -p dist
cp -r index.html styles.css game.js data.js levels-extra.js bonuses.js newyear.js newyear-game.js kuzia-stories.js book.js book-pages.js book-quiz.js level-art.js icons.js rooms.js rooms-extra.js \
  manifest.webmanifest sw.js assets fonts dist/
