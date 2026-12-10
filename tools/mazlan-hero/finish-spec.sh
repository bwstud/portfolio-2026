#!/bin/sh
# The Spec clip for the Mazlan Builder sheet, from record-spec.mjs's master:
#   sh finish-spec.sh <master.mp4>
# Writes images/mazlan-builder-spec.mp4 (1512 × 950, 60 fps, like the Groom Lake sheet clips) and its poster, the
# last frame: the spec in the panel.
set -e
M="$1"; OUT="$(cd "$(dirname "$0")/../.." && pwd)/images"
ffmpeg -v error -y -i "$M" -vf "scale=1512:950:flags=lanczos" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p \
  -movflags +faststart -an "$OUT/mazlan-builder-spec.mp4"
tmp="$(mktemp -d)"
ffmpeg -v error -y -sseof -0.1 -i "$M" -frames:v 1 -vf "scale=1512:950:flags=lanczos" "$tmp/poster.png"
python3 -c "from PIL import Image; Image.open('$tmp/poster.png').convert('RGB').save('$OUT/mazlan-builder-spec-poster.webp', quality=80, method=6)"
rm -rf "$tmp"
ls -la "$OUT/mazlan-builder-spec.mp4" "$OUT/mazlan-builder-spec-poster.webp"
