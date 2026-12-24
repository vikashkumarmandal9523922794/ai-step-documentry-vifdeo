#!/bin/bash
# make_short.sh LONG.mp4 START_SEC DURATION_SEC overlay.png OUT.mp4
# 16:9 long video -> 1080x1920 Short: blurred fill + full-width video at y=700 + transparent headline overlay (templates/shorts/ov.js).
# Pick START/END inside a VO pause (ffmpeg silencedetect n=-35dB d=0.2) so no word is cut. Keep <= 60 s.
F=${FFMPEG:-ffmpeg}; fo=$(python3 -c "print($3-0.6)")
$F -loglevel error -y -ss $2 -t $3 -i "$1" -i "$4" -filter_complex "[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.18[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=0:700[v1];[v1][1:v]overlay=0:0,format=yuv420p[v];[0:a]afade=t=in:d=0.15,afade=t=out:st=$fo:d=0.6[au]" -map "[v]" -map "[au]" -c:v libx264 -preset medium -crf 19 -r 30 -c:a aac -b:a 256k -movflags +faststart "$5"
