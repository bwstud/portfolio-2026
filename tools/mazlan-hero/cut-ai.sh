#!/bin/zsh
# Cuts the Mazlan Builder film's shots out of the masters record-ai.mjs writes, into src/<shot>.mp4: a window of the
# recording (in page px, 1600 × 1000; the masters are 2x), from one time to another, retimed to the length the shot
# has in compose.html. Small, sharp and quick to seek (a keyframe every 6 frames), so the film can step through them.
#   ./cut-ai.sh <masters dir>     (a shot whose master isn't there is left as it is)
set -e
rec=${1:?masters dir}
here=${0:A:h}
mkdir -p "$here/src"
# shot          master  from    to      length  x     y    w     h
shots=(
  "ask-type     ask     0.40    3.40    2.20    540   200  820   365"
  "ask-read     ask     3.60    6.40    2.40    0     0    1600  1000"
  "ask-snap     ask     6.30    7.80    1.40    320   290  600   520"
  "change-ask   change  0.40    2.50    1.80    320   60   600   480"
  "change-pick  change  2.50    4.25    1.40    320   550  600   400"
  "change-reqs  change  4.30    8.40    2.80    0     0    1600  1000"
  "spec-form    spec    0.20    0.65    0.45    1000  160  580   520"
  "spec-pick    spec    0.70    1.15    0.45    1050  370  510   110"
  "spec-gate    spec    1.40    1.85    0.45    350   200  570   560"
  "spec-sum     spec    2.40    2.85    0.45    970   100  600   320"
  "spec-read    spec    4.00    8.90    2.60    965   60   620   940"
  "eng-trace    eng     0.40    1.90    1.80    0     0    1600  1000"
  "eng-map      eng     1.90    4.30    2.20    1010  120  530   480"
  "eng-make     eng     4.60    7.40    1.40    320   200  600   620"
  "eng-apply    eng     7.00    8.70    1.40    320   520  600   300"
  "eng-fail     eng     8.70    11.10   2.00    320   200  600   400"
  "eng-fix      eng     11.10   12.70   1.40    1000  500  560   220"
  "eng-end      eng     13.90   17.85   3.20    0     0    1600  1000"
)
for s in $shots; do
  read name master from to len x y w h <<< "$s"
  [[ -f "$rec/$master.mp4" ]] || { print "$name: no $master.mp4 in $rec, left as it is"; continue }   # re-cut only what was re-recorded
  span=$(( to - from ))
  ffmpeg -y -loglevel error -ss $from -t $span -i "$rec/$master.mp4" \
    -vf "crop=$((w*2)):$((h*2)):$((x*2)):$((y*2)),setpts=(PTS-STARTPTS)*$len/$span,fps=60" \
    -c:v libx264 -preset slow -crf 16 -g 6 -pix_fmt yuv420p -an -movflags +faststart "$here/src/$name.mp4"
  printf '%-14s %5.2fs  %5d KB\n' $name $len $(( $(stat -f %z "$here/src/$name.mp4") / 1024 ))
done
