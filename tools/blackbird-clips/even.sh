#!/bin/zsh
# ./even.sh <master.mp4> [chars per second=12]
# Typing in a clip, made fluid: the driver types a character at a time (typechars), which lands one every ~0.4s,
# evenly but slowly. This plays that stretch of the master faster, so the characters come in on a steady beat at a
# typing speed (12 a second by default); everything before and after stays at real speed. Reads <master>.keys (the
# moment each character landed, written by rec.sh) and rewrites the master in place. Does nothing without keys.
set -e
m=$1; cps=${2:-12}; keys=${m:r}.keys
[[ -s $keys ]] || { echo "no keys for $m"; exit 0; }
read a b f <<< $(python3 -c "
k=[float(x) for x in open('$keys')]; iv=(k[-1]-k[0])/max(1,len(k)-1)
print(max(0,k[0]-iv), k[-1]+0.03, iv*$cps)")
ffmpeg -y -loglevel error -i $m -filter_complex "[0]split=3[x][y][z];[x]trim=0:$a,setpts=PTS-STARTPTS[h];[y]trim=$a:$b,setpts=(PTS-STARTPTS)/${f}[t];[z]trim=$b,setpts=PTS-STARTPTS[e];[h][t][e]concat=n=3,fps=60" \
  -c:v libx264 -preset slow -crf 14 -pix_fmt yuv420p -g 30 -an ${m:r}.even.mp4
mv ${m:r}.even.mp4 $m; rm $keys
printf '%s  typing %.1fs → %.1fs\n' ${m:t} $((b - a)) $(( (b - a) / f ))
