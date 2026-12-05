#!/bin/zsh
# The Groom Lake hero film as the site plays it: the composed film (compose.html) at 1600 x 1000, and its poster.
#   ./assemble.sh <film master.mp4>
# The master, a high-quality render of compose.html: node render.mjs <master.mp4> 60 1 10
# Writes images/groom-lake-hero.mp4 and its poster (the frame at 7.5 s: the draft record open beside the chat).
# (The film used to open with a recording of the sign-in, record-signin.mjs, joined on here; it now opens on Mazlan.)
set -e
master=${1:?film master}
POSTER_AT=7.5
root=${0:A:h:h:h}
tmp=$(mktemp -d)
ffmpeg -y -loglevel error -i "$master" -vf "fps=60,scale=1600:1000:flags=lanczos,setsar=1" \
  -c:v libx264 -preset veryslow -crf 23 -tune animation -pix_fmt yuv420p -movflags +faststart -an "$root/images/groom-lake-hero.mp4"
ffmpeg -y -loglevel error -ss $POSTER_AT -i "$root/images/groom-lake-hero.mp4" -frames:v 1 "$tmp/poster.png"
python3 -c "from PIL import Image; Image.open('$tmp/poster.png').convert('RGB').save('$root/images/groom-lake-hero-poster.webp', quality=80, method=6)"
rm -rf "$tmp"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$root/images/groom-lake-hero.mp4"
