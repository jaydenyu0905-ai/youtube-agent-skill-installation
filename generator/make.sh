#!/usr/bin/env bash
# Renders every video defined in page.js into ../videos (or the folder given as $1).
# Needs: node with playwright, python3 with numpy, ffmpeg.
set -euo pipefail
out=$(realpath -m "${1:-$(dirname "$0")/../videos}")
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
cp "$(dirname "$0")"/{page.js,render.js,music.py,f.woff2} "$work"
mkdir -p "$out"; cd "$work"
node render.js
python3 music.py
for f in *.mp4; do
  ffmpeg -y -loglevel error -i "$f" -i "${f%.mp4}.wav" -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart "$out/$f"
done
