#!/bin/sh
# One contact sheet per site video: a frame every 2.5 s, 4×4, timestamps burned in. Writes <out>/clips/*-sheet.png and INDEX.txt.
# Usage: sh contact-sheets.sh <repo-root> <out-dir>    (FFMPEG / FFPROBE override the binaries; AV1 copies are skipped)
set -e
R="$1"; O="$2/clips"; FF="${FFMPEG:-ffmpeg}"; FP="${FFPROBE:-ffprobe}"; mkdir -p "$O"; : > "$O/INDEX.txt"
for f in "$R"/images/*.mp4 "$R"/images/blackbird-screens/clips/*.mp4; do
  n=$(basename "$f" .mp4); case "$n" in *.av1) continue;; esac
  d=$("$FP" -v error -show_entries format=duration -of csv=p=0 "$f")
  r=$("$FP" -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$f")
  w=480; case "$r" in 3*) w=240;; esac
  "$FF" -v error -y -i "$f" -vf "fps=1/2.5,scale=$w:-1,drawtext=text='%{pts\:hms}':x=6:y=6:fontsize=14:fontcolor=white:box=1:boxcolor=black@0.6,tile=4x4:padding=4" -frames:v 1 "$O/$n-sheet.png" 2>/dev/null \
    || "$FF" -v error -y -i "$f" -vf "fps=1/2.5,scale=$w:-1,tile=4x4:padding=4" -frames:v 1 "$O/$n-sheet.png"
  echo "$n ${d}s $r" >> "$O/INDEX.txt"
done
wc -l < "$O/INDEX.txt"
