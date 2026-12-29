"""Albania vertical Shorts cut from the finished film (its own voice + music).  build.py s1 words.json workdir
words.json: [[start, end, word], ...] on the film clock.  Captions, header, cover and end card are made by overlay.js."""
import json, subprocess, sys, os
k, W = sys.argv[1], sys.argv[3]; H = os.path.dirname(os.path.abspath(__file__)); q = json.load(open(H + '/plan.json'))[k]
F = H + '/../deliver/Albania_FINAL.mp4'; END = 1.4; CW = q.get('w', 1760)
run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
inp, fl, lab, T = [], [], '', 0
for n, (a, z) in enumerate(q['parts']):
    h = int(round(1080 * 1080 / CW / 2) * 2); x = (1920 - CW) // 2
    inp += ['-ss', f'{a:.3f}', '-t', f'{z - a:.3f}', '-i', F]
    fl.append(f'[{n}:v]fps=30,setpts=PTS-STARTPTS,split[a{n}][b{n}];[a{n}]crop=608:1080:656:0,scale=270:480,gblur=14,eq=brightness=-.14:saturation=.8,scale=1080:1920,setsar=1[g{n}];[b{n}]crop={CW}:1080:{x}:0,scale=1080:{h}:flags=lanczos,setsar=1[p{n}];[g{n}][p{n}]overlay=0:{400 + (1080 - h) // 2}:shortest=1[v{n}];'
              f'[{n}:a]asetpts=PTS-STARTPTS,afade=t=in:d=0.04,afade=t=out:st={z - a - .25:.3f}:d=0.25[s{n}]')
    lab += f'[v{n}][s{n}]'; T += z - a
N = len(q['parts'])
fl.append(f"{lab}concat=n={N}:v=1:a=1[c][ca];[c][{N}:v]overlay=0:0[d];[{N + 1}:v]fps=30[cp];[d][cp]overlay=0:1474:eof_action=pass[e0];[e0]format=yuv420p[e];[{N + 2}:v]fps=30,format=yuv420p,setsar=1,trim=duration={END}[z];[e][z]concat=n=2:v=1:a=0[o];"
          f"[ca]apad=pad_dur={END},atrim=duration={T + END:.3f},afade=t=out:st={T + END - 1.2:.3f}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[oa]")
out = f'{H}/TIJORI_Albania_Short_{k}.mp4'
run('-filter_complex_threads', '2', *inp, '-i', f'{W}/{k}_head.png', '-f', 'concat', '-safe', '0', '-i', f'{W}/{k}_cap.txt', '-loop', '1', '-framerate', '30', '-t', '3', '-i', f'{W}/{k}_end.png',
    '-filter_complex', ';'.join(fl), '-map', '[o]', '-map', '[oa]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '2', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out)
print(k, 'parts', N, 'seconds', round(T + END, 2))
