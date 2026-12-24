# maps trimmed-whisper time T -> time in deliver/VO_1.1x_amplified.mp3 (original/1.1)
import numpy as np, subprocess, json, os
C = os.path.dirname(os.path.abspath(__file__)) + '/v5/pieces.json'
if not os.path.exists(C):
    sr = 44100
    raw = subprocess.run(['/root/.local/bin/ffmpeg', '-loglevel', 'error', '-i', os.path.dirname(C) + '/in.mp3', '-ac', '2', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, dtype=np.float32).reshape(-1, 2)
    w = int(sr * 0.01); n = len(x) // w
    db = 20 * np.log10(np.sqrt((x[:n * w].mean(1).reshape(n, w) ** 2).mean(1)) + 1e-9)
    quiet = db < -50; runs = []; i = 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            runs.append((i, j)); i = j
        else: i += 1
    pieces = []; pos = 0
    for a, b in runs:
        s, e = a * w, b * w; dur = (e - s) / sr
        if a == 0 or b == n: k = 0.15
        else:
            if dur < 0.3: continue
            k = 0.22
        if dur <= k: continue
        if a == 0: cs, ce = 0, e - int(sr * k)
        elif b == n: cs, ce = s + int(sr * k), len(x)
        else: cs, ce = s + int(sr * k / 2), e - int(sr * k / 2)
        pieces.append((pos / sr, cs / sr)); pos = ce
    pieces.append((pos / sr, len(x) / sr)); json.dump(pieces, open(C, 'w'))
PC = json.load(open(C))
def orig(T):
    acc = 0
    for s, e in PC:
        L = e - s
        if T <= acc + L: return s + (T - acc)
        acc += L
    return PC[-1][1]
def N(T): return orig(T) / 1.1
W = json.load(open(os.path.dirname(C) + '/wt/trimmed.json'))['segments']
