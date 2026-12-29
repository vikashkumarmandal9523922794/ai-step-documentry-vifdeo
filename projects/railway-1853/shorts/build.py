"""One vertical Short from the finished film.  build.py s1 info.json voice_plus_sfx.wav workdir"""
import json, subprocess, sys, os, numpy as np
k, info, vs, W = sys.argv[1:]; H = os.path.dirname(os.path.abspath(__file__)); q = json.load(open(H + '/plan.json'))[k]; I = json.load(open(info)); F = H + '/../out/TIJORI_Railway_1853_master.mp4'; SR = 48000; END = 1.4
run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
inp, fl, lab, n, tot = [], [], '', 0, 0
for a, z in q['parts']:
    A, Z = round(a * 30), round(z * 30)
    for i, (s, e) in enumerate(I['shots']):
        s2, e2 = max(s, A), min(e, Z)
        if e2 - s2 < 2: continue
        cx, w = q['xw'].get(str(i), [.5, 1300]); h = int(round(1080 * 1080 / w / 2) * 2); x = int(min(max(cx * 1920 - w / 2, 0), 1920 - w))
        inp += ['-ss', f'{(s2 - .5) / 30 if s2 else 0:.5f}', '-t', f'{(e2 - s2 + 3) / 30:.4f}', '-i', F]
        fl.append(f'[{n}:v]trim=end_frame={e2 - s2},setpts=PTS-STARTPTS,split[a{n}][b{n}];[a{n}]crop=608:1080:{int(min(max(cx * 1920 - 304, 0), 1312))}:0,scale=270:480,gblur=14,eq=brightness=-.12:saturation=.8,scale=1080:1920,setsar=1[g{n}];[b{n}]crop={w}:1080:{x}:0,scale=1080:{h}:flags=lanczos,setsar=1[p{n}];[g{n}][p{n}]overlay=0:{380 + (1080 - h) // 2}:shortest=1[v{n}]')
        lab += f'[v{n}]'; n += 1; tot += e2 - s2
T = tot / 30
fl.append(f"{lab}concat=n={n}:v=1:a=0,fps=30[c];[c][{n}:v]overlay=0:0[d];[{n + 1}:v]fps=30[cp];[d][cp]overlay=0:1474:eof_action=pass[e0];[e0]format=yuv420p[e];[{n + 2}:v]fps=30,format=yuv420p,setsar=1,trim=duration={END}[z];[e][z]concat=n=2:v=1:a=0[o]")
# sound: voice + effects cut on the same frames, one unbroken music bed under them
load = lambda p, *a: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
D = []
for a, z in q['parts']:
    A, Z = round(a * 30) / 30, round(z * 30) / 30; x = load(vs, '-ss', f'{A:.5f}', '-t', f'{Z - A:.5f}'); m = round((Z - A) * SR); x = np.pad(x, ((0, max(0, m - len(x))), (0, 0)))[:m]; f = np.linspace(0, 1, int(.03 * SR))[:, None]; x[:len(f)] *= f; x[-len(f):] *= f[::-1]; D.append(x)
D = np.concatenate(D); L = int((T + END) * SR); D = np.pad(D, ((0, max(0, L - len(D))), (0, 0)))[:L]
pk = np.abs(D).max(1); vr = np.sqrt((D[pk > .02] ** 2).mean()); env = np.convolve(pk[::480], np.ones(60) / 60, 'same'); env = np.clip(np.interp(np.arange(L), np.arange(len(env)) * 480, env) / (vr * .5), 0, 1)
M = load(H + f'/../music/{q["music"]}.mp3')[:L]; M = np.pad(M, ((0, L - len(M)), (0, 0))); M *= vr / np.sqrt((M ** 2).mean()) * 10 ** ((-20 + 6 * (1 - env)) / 20)[:, None]; M[-int(1.2 * SR):] *= np.linspace(1, 0, int(1.2 * SR))[:, None]
(D + M).astype(np.float32).tofile(f'{W}/{k}.f32'); run('-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f'{W}/{k}.f32', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000', f'{W}/{k}.wav'); os.remove(f'{W}/{k}.f32')
out = f'{H}/TIJORI_Railway_Short_{k}.mp4'
run('-filter_complex_threads', '2', *inp, '-i', f'{W}/{k}_head.png', '-f', 'concat', '-safe', '0', '-i', f'{W}/{k}_cap.txt', '-loop', '1', '-framerate', '30', '-t', '3', '-i', f'{W}/{k}_end.png', '-i', f'{W}/{k}.wav', '-filter_complex', ';'.join(fl), '-map', '[o]', '-map', f'{n + 3}:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '2', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out)
print(k, 'shots', n, 'seconds', round(T + END, 2))
