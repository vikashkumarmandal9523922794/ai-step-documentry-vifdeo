#!/bin/bash
# finish.sh video.mp4 mix.wav out.mp4 : mux + two-pass loudnorm -14 LUFS
F=~/.local/bin/ffmpeg
J=$($F -hide_banner -i "$2" -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
ii=$(echo "$J"|python3 -c "import json,sys;d=json.load(sys.stdin);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
$F -y -loglevel error -i "$1" -i "$2" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1:LRA=11:$ii:linear=true" -ar 48000 -c:a aac -b:a 320k -shortest -movflags +faststart "$3"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$3"
$F -hide_banner -i "$3" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
