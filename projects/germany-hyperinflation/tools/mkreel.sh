#!/bin/bash
# mkreel.sh frames_dir out.mp4 : renumber element-N.jpeg -> mp4
D=$(mktemp -d); python3 - "$1" "$D" <<'PY'
import os,re,sys
src,dst=sys.argv[1],sys.argv[2]
fs=sorted((int(re.findall(r'(\d+)',f)[-1]),f) for f in os.listdir(src) if f.endswith(('.jpeg','.jpg')))
for i,(n,f) in enumerate(fs): os.symlink(os.path.abspath(os.path.join(src,f)),f'{dst}/{i:05d}.jpg')
print(len(fs),'frames, first',fs[0][0],'last',fs[-1][0])
PY
mkdir -p $(dirname "$2"); ~/.local/bin/ffmpeg -loglevel error -y -framerate 30 -i $D/%05d.jpg -c:v libx264 -crf 14 -g 15 -pix_fmt yuv420p "$2"; rm -rf $D
