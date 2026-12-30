#!/usr/bin/env bash
# Edit config.json with the shop's details, then run this. Output: sample-barber.mp4
set -euo pipefail
d=$(cd "$(dirname "$0")" && pwd); w=$(mktemp -d); trap 'rm -rf "$w"' EXIT
python3 "$d/music.py" "$w/m.wav"; node "$d/render.js" "$d/sample-barber.mp4" "$w/m.wav"
