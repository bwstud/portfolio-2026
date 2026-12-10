#!/bin/sh
# A section clip for the Mazlan Builder sheet, from one of record-sheet.mjs's masters:
#   sh finish-sheet.sh <master.mp4> <name>        e.g. sh finish-sheet.sh out/spec.mp4 spec
# Writes images/mazlan-builder-<name>.mp4 (1512 × 950, 60 fps, like the Groom Lake sheet clips) and its poster, the
# clip's last frame.
set -e
M="$1"; N="$2"; [ -n "$N" ] || { echo "usage: finish-sheet.sh <master.mp4> <name>"; exit 1; }; OUT="$(cd "$(dirname "$0")/../.." && pwd)/images"
ffmpeg -v error -y -i "$M" -vf "scale=1512:950:flags=lanczos" -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p \
  -movflags +faststart -an "$OUT/mazlan-builder-$N.mp4"
tmp="$(mktemp -d)"
ffmpeg -v error -y -sseof -0.1 -i "$M" -frames:v 1 -vf "scale=1512:950:flags=lanczos" "$tmp/poster.png"
python3 -c "from PIL import Image; Image.open('$tmp/poster.png').convert('RGB').save('$OUT/mazlan-builder-$N-poster.webp', quality=80, method=6)"
rm -rf "$tmp"
ls -la "$OUT/mazlan-builder-$N.mp4" "$OUT/mazlan-builder-$N-poster.webp"
