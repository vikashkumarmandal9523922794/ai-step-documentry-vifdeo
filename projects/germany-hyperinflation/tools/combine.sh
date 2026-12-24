#!/bin/bash
# combine.sh : trim each part at its VO end (voice stays continuous, untouched), concat, loudnorm -14 LUFS
set -e
cd /home/user/ai-video-editor/projects/germany-hyperinflation
F=~/.local/bin/ffmpeg; S=studio/out
# part durations up to VO end: P1 6+139.9, P2 297.3-139.9, P3 422.8-297.3, P4 532.7-422.8, P5 full
D=(145.9 157.4 125.5 109.9 101.9)
IN=""; FC=""; n=0
for i in 1 2 3 4 5; do
  d=${D[$((i-1))]}
  IN="$IN -i $S/p${i}_video.mp4 -i parts/p$i/mix.wav"
  FC="$FC[$((2*n)):v]trim=0:$d,setpts=PTS-STARTPTS[v$n];[$((2*n+1)):a]atrim=0:$d,asetpts=PTS-STARTPTS[a$n];"
  n=$((n+1))
done
FC="$FC[v0][a0][v1][a1][v2][a2][v3][a3][v4][a4]concat=n=5:v=1:a=1[v][a]"
$F -loglevel error -y $IN -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -g 60 -c:a pcm_s24le final_tmp.mkv
$F -loglevel error -y -i final_tmp.mkv -vn -c:a pcm_s24le final_tmp.wav
tools/finish.sh final_tmp.mkv final_tmp.wav TIJORI_Germany_1923_FINAL.mp4
