#!/bin/bash
# joins the 3D frames, the paper graphics, labels, watermark and sound into the 34 s sample
set -e
O=/tmp/claude-0/s/710689252926/scratchpad; E=/home/user/ai-step-documentry-vifdeo/projects/railway-1853/engine/eng; V="-c:v libx264 -crf 14 -preset veryfast -pix_fmt yuv420p -r 30"
declare -A N=([s01]=60 [s02]=53 [s03]=73 [s05]=76 [s06]=111 [s07]=84 [s09]=65 [s10]=111 [s11]=85 [s12]=119)   # exact frames per shot (cutsS.js)
for s in ${SHOTS:-s01 s02 s03 s05 s06 s07 s09 s10 s11 s12}; do
  L=""; case $s in s06) L=train;; s09) L=london;; s10) L=ghat;; s12) L=lagaan;; esac
  if [ -n "$L" ]; then ffmpeg -v error -y -framerate 30 -i $E/frS/$s/%04d.jpg -i $O/mark.png -loop 1 -framerate 30 -i $E/lab_$L.png -filter_complex "[2]format=rgba,scale=1382:-1,fade=in:st=0.25:d=0.25:alpha=1[l];[0][1]overlay[a];[a][l]overlay=(W-w)/2:'908+24*max(0,1-(t-0.25)/0.3)*gte(t,0.25)':shortest=1,format=yuv420p" $V -frames:v ${N[$s]} $O/x_$s.mp4 &
  else ffmpeg -v error -y -framerate 30 -i $E/frS/$s/%04d.jpg -i $O/mark.png -filter_complex "[0][1]overlay,format=yuv420p" $V -frames:v ${N[$s]} $O/x_$s.mp4 & fi
  while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .3; done
done; wait
A=""; for f in x_s01 x_s02 x_s03 RailLedger x_s05 x_s06 x_s07 RailMap x_s09 x_s10 x_s11 x_s12; do A="$A -i $O/$f.mp4"; done
ffmpeg -v error -y $A -i $O/mixS.wav -filter_complex "$(for i in $(seq 0 11); do echo -n "[$i:v]scale=in_range=auto:out_range=tv,setsar=1,format=yuv420p[v$i];"; done)$(for i in $(seq 0 11); do echo -n "[v$i]"; done)concat=n=12[c];[c]fade=out:st=33.55:d=0.4[v]" -map "[v]" -map 12:a -c:v libx264 -crf 21 -preset faster -r 30 -c:a aac -b:a 256k -movflags +faststart $O/Railway_sample_34s.mp4
