#!/bin/zsh
# The Mazlan Builder intro film as the site plays it: the composed film (compose.html) at 1600 x 1000, and its poster.
#   ./assemble.sh <film master.mp4>
# The master, a high-quality render of compose.html: node render.mjs <master.mp4> 60 1 10
# Writes images/mazlan-builder-film.mp4 (no audio) and its poster (the frame at 15.0s: the spec read down to its requirements, with the two risks decided beside them).
set -e
master=${1:?film master}
POSTER_AT=15.0
root=${0:A:h:h:h}
tmp=$(mktemp -d)
ffmpeg -y -loglevel error -i "$master" -vf "fps=60,scale=1600:1000:flags=lanczos,setsar=1" \
  -c:v libx264 -preset veryslow -crf 23 -tune animation -pix_fmt yuv420p -movflags +faststart -an "$root/images/mazlan-builder-film.mp4"
ffmpeg -y -loglevel error -ss $POSTER_AT -i "$root/images/mazlan-builder-film.mp4" -frames:v 1 "$tmp/poster.png"
python3 -c "from PIL import Image; Image.open('$tmp/poster.png').convert('RGB').save('$root/images/mazlan-builder-film-poster.webp', quality=80, method=6)"
rm -rf "$tmp"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$root/images/mazlan-builder-film.mp4"
