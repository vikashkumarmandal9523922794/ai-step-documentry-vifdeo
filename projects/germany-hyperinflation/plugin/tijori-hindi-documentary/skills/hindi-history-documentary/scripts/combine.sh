#!/bin/bash
# combine.sh OUT.mp4 "p1_video.mp4:p1_mix.wav:dur1" "p2_video.mp4:p2_mix.wav:dur2" ...
# Trims each part at its VO end (voice stays continuous, untouched), concats video+audio, then finish.sh -> -14 LUFS.
set -e
F=${FFMPEG:-ffmpeg}; OUT=$1; shift; HERE=$(cd "$(dirname "$0")" && pwd)
IN=""; FC=""; n=0; CAT=""
for spec in "$@"; do IFS=: read v a d <<< "$spec"
  IN="$IN -i $v -i $a"
  FC="$FC[$((2*n)):v]trim=0:$d,setpts=PTS-STARTPTS[v$n];[$((2*n+1)):a]atrim=0:$d,asetpts=PTS-STARTPTS[a$n];"
  CAT="$CAT[v$n][a$n]"; n=$((n+1)); done
FC="$FC${CAT}concat=n=$n:v=1:a=1[v][a]"
$F -loglevel error -y $IN -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -g 60 -c:a pcm_s24le final_tmp.mkv
$F -loglevel error -y -i final_tmp.mkv -vn -c:a pcm_s24le final_tmp.wav
bash "$HERE/finish.sh" final_tmp.mkv final_tmp.wav "$OUT"
