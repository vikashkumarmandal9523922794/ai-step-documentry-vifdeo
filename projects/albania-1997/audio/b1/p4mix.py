#!/usr/bin/env python3
"""B1 mix: VO (vo_v5_106.wav at +4 s) + user music cues placed like the reference (bed under voice ~-22 dB,
swells in pauses, impact + hard silence) + SFX at ~30% of voice RMS. Times in VO seconds."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000; A0 = 320.6; END_P = 415.9; TOTAL = END_P - A0
import json
K = json.load(open('/home/user/ai-video-editor/projects/albania-1997/audio/b11_map.json'))
def mp(v):
    if v >= 900: return NEW_END
    import bisect
    i = max(0, min(len(K) - 2, bisect.bisect_left([k[0] for k in K], v) - 1)); (a, x), (b, y) = K[i], K[i + 1]
    return x + (y - x) * min(1, max(0, (v - a) / (b - a)))
END = 999
A = '/home/user/ai-video-editor/projects/albania-1997/'; MU = A + 'music/'
SFXD = '/home/user/ai-video-editor/projects/germany-hyperinflation/studio/public/sfx/'
def load(p):
    if p.endswith('.mp3'):
        import subprocess
        raw = subprocess.run(['/root/.local/bin/ffmpeg', '-loglevel', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
    x, sr = sf.read(p, always_2d=True)
    if sr != SR: x = resample_poly(x, SR, sr, axis=0)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    return x[:, :2]
def ma(x, w):
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[w:] - c[:-w]) / w; p = len(x) - len(y); return np.pad(y, (p // 2, p - p // 2), 'edge')
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
n = int(TOTAL * SR); S = lambda v: max(0, min(n, int((v - A0) * SR)))
vo = load(A + 'deliver/VO_1.1x_amplified.mp3')[int(A0 * SR):int(END_P * SR)]
V = np.zeros((n, 2)); V[:len(vo)] = vo[:n]
k = int(0.25 * SR); V[-k:] *= np.linspace(1, 0, k)[:, None] ** 2
act = V[np.abs(V).max(1) > 0.02]; vr = rms(act)
env = ma(np.abs(V).max(1), int(0.2 * SR)); sp = np.clip(env / (vr * 0.45), 0, 1)
spk = np.clip(ma(ma(sp, int(0.5 * SR)), int(0.3 * SR)) * 1.4, 0, 1)
CUES = [
  ('Kevin_MacLeod_-_Hitman.mp3', 20.0, 320.6, 349.5, -28, 6, 0.3, 0.4),
  ('Aaron_Kenny_-_Downtown_Metropolis_Chase.mp3', 0.0, 349.3, 385.4, -29, 6, 0.4, 0.6),
  ('Classical_Lullaby_-_Dark_Ambient_Tension.mp3', 60.0, 385.2, 401.5, -29, 7, 0.6, 0.6),
  ('Loopop_-_Lyra_Mortis.mp3', 0.0, 401.3, 415.9, -27, 7, 0.8, 1.2),
]
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in CUES:
    x = load(MU + f); i0 = int(off * SR); L = S(b) - S(a); seg = x[i0:i0 + L]
    seg = np.pad(seg, ((0, L - len(seg)), (0, 0)))
    seg = seg / rms(seg[np.abs(seg).max(1) > 1e-3]) * vr
    g = 10 ** ((lev + sw * (1 - spk[S(a):S(b)])) / 20)
    e = np.ones(L); k = int(fi * SR); e[:k] = np.linspace(0, 1, k) ** 2; k = int(fo * SR); e[-k:] *= np.linspace(1, 0, k) ** 1.5
    M[S(a):S(b)] += seg * (g * e)[:, None]
STAMPS = [321.0, 323.6, 329.4, 344.6, 347.1, 347.6, 348.1, 348.6, 359.4, 361.3, 365.6, 401.7, 404.4, 414.6]
SFX = [(t, 'stamp', 1.1) for t in STAMPS] + [(t, 'thud', 0.8) for t in STAMPS] + [(t, 'SUB', 0.9) for t in STAMPS]
CUTS = [325.2, 329.1, 334.2, 342.2, 347.0, 349.4, 361.0, 367.4, 371.1, 374.3, 378.0, 382.6, 385.3, 389.0, 392.2, 395.4, 401.4, 405.9, 410.2]
SFX += [(t - 0.15, 'whoosh_soft', 0.5) for t in CUTS]
SFX += [(322.4, 'pop', 0.4), (325.2, 'crowd', 0.7)]
SFX += [(330.6 + i * 0.267 + 0.3, 'thud', 0.6) for i in range(5)]
SFX += [(335.5, 'knock', 0.9), (335.9, 'knock', 0.8), (336.3, 'knock', 0.7), (334.2, 'wind', 0.5)]
SFX += [(340.0, 'pop_soft', 0.4), (341.3, 'pop_soft', 0.4), (342.3, 'pop_soft', 0.4), (344.4, 'chime_down', 0.4)]
SFX += [(347.0, 'crowd', 0.9)]
SFX += [(349.7, 'pop', 0.4), (350.9, 'pop_soft', 0.4), (354.6, 'pop', 0.4), (356.4, 'pop_soft', 0.4)]
SFX += [(362.2, 'riser', 0.5)]
SFX += [(367.4, 'wind', 0.7), (371.1, 'crowd', 0.8), (374.3, 'rumble', 0.6)]
SFX += [(378.3, 'rattle', 0.5)]
SFX += [(382.6, 'wind', 0.6), (385.6, 'sea', 0.5), (389.0, 'sea', 0.9), (392.2, 'sea', 0.6), (392.6, 'heart', 0.4)]
SFX += [(396.0, 'swish', 0.5), (398.4, 'pop', 0.4), (399.9, 'pop_soft', 0.4)]
SFX += [(401.9, 'paper', 0.4), (402.4, 'paper', 0.4), (402.9, 'paper', 0.4), (403.3, 'buzz_wrong', 0.4), (403.9, 'ding', 0.5)]
SFX += [(406.4, 'chime_down', 0.35)]
SFX += [(414.0, 'slide', 0.5)]
def sub():
    tt = np.arange(int(0.9 * SR)) / SR; f = 70 * np.exp(-tt * 3) + 38
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5.5); return np.repeat(y[:, None], 2, 1)
X = np.zeros((n, 2))
for t, name, gn in SFX:
    x = sub() if name == 'SUB' else load(SFXD + name + '.wav'); m = np.abs(x).max(1) > 0.01
    x = x / (rms(x[m]) if m.any() else 1) * vr * 0.30 * gn
    if name in ('sea', 'crowd', 'wind', 'type', 'riser'):
        L = {'sea': 6, 'crowd': 3.4, 'wind': 6, 'type': 1.5, 'riser': 3.0}[name]; x = x[:int(L * SR)]; e = np.ones(len(x)); k = int(0.4 * SR); e[:k] = np.linspace(0, 1, k); e[-k:] *= np.linspace(1, 0, k); x *= e[:, None] * 0.6
    i = S(t); j = min(n, i + len(x)); X[i:j] += x[:j - i]
out = V + M + X; pk = np.abs(out).max()
if pk > 0.98: out *= 0.98 / pk
sf.write(A + 'audio/b1/p4_mix.wav', out, SR, subtype='PCM_24')
mr = M[np.abs(M).max(1) > 1e-4]
print('ok', round(TOTAL, 2), 'voice', round(20 * np.log10(vr), 1), 'music', round(20 * np.log10(rms(mr)), 1))
