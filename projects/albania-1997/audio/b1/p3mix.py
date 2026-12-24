#!/usr/bin/env python3
"""B1 mix: VO (vo_v5_106.wav at +4 s) + user music cues placed like the reference (bed under voice ~-22 dB,
swells in pauses, impact + hard silence) + SFX at ~30% of voice RMS. Times in VO seconds."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000; A0 = 267.1; END_P = 320.6; TOTAL = END_P - A0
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
  ('Kevin_MacLeod_-_Impact_Intermezzo.mp3', 0.0, 267.1, 288.2, -29, 6, 0.4, 0.5),
  ('Aaron_Kenny_-_Dark_Alley_Deals.mp3', 50.0, 288.0, 308.1, -29, 6, 0.5, 0.5),
  ('Audionautix_-_High_Tension_1.mp3', 40.0, 307.9, 320.6, -28, 6, 0.4, 0.8),
]
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in CUES:
    x = load(MU + f); i0 = int(off * SR); L = S(b) - S(a); seg = x[i0:i0 + L]
    seg = np.pad(seg, ((0, L - len(seg)), (0, 0)))
    seg = seg / rms(seg[np.abs(seg).max(1) > 1e-3]) * vr
    g = 10 ** ((lev + sw * (1 - spk[S(a):S(b)])) / 20)
    e = np.ones(L); k = int(fi * SR); e[:k] = np.linspace(0, 1, k) ** 2; k = int(fo * SR); e[-k:] *= np.linspace(1, 0, k) ** 1.5
    M[S(a):S(b)] += seg * (g * e)[:, None]
STAMPS = [301.9, 304.1, 314.4, 318.9]
SFX = [(t, 'stamp', 1.1) for t in STAMPS] + [(t, 'thud', 0.8) for t in STAMPS] + [(t, 'SUB', 0.9) for t in STAMPS]
CUTS = [270.7, 277.3, 283.7, 288.1, 301.1, 303.8, 308.0, 316.8]
SFX += [(t - 0.15, 'whoosh_soft', 0.5) for t in CUTS]
SFX += [(267.6, 'sting', 0.6)] + [(268.6 + i * 0.13, 'pop_soft', 0.35) for i in range(3)]
SFX += [(271.0, 'pop_soft', 0.4), (272.2, 'cash', 0.6), (274.6, 'pop', 0.45)]
SFX += [(277.5, 'pop_soft', 0.4), (278.4, 'pop_soft', 0.4), (279.4, 'cash', 0.6), (281.4, 'buzz_wrong', 0.3)]
SFX += [(283.75, 'wind', 0.6), (284.3, 'buzz_wrong', 0.3), (285.9, 'buzz_wrong', 0.3)]
SFX += [(288.5, 'pop_soft', 0.4)] + [(288.1 + b, 'swish', 0.45) for b in (2.4, 5.2, 7.2, 8.6, 10.0, 12.4)]
SFX += [(297.3, 'slide', 0.4)]
SFX += [(303.8, 'crowd', 0.5), (305.5, 'pop_soft', 0.4)]
SFX += [(308.6 + i * 0.267, 'tick', 0.35) for i in range(13)] + [(313.0, 'impact', 0.8)]
SFX += [(320.0, 'rumble', 0.6)]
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
sf.write(A + 'audio/b1/p3_mix.wav', out, SR, subtype='PCM_24')
mr = M[np.abs(M).max(1) > 1e-4]
print('ok', round(TOTAL, 2), 'voice', round(20 * np.log10(vr), 1), 'music', round(20 * np.log10(rms(mr)), 1))
