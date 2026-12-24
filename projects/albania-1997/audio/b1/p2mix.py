#!/usr/bin/env python3
"""B1 mix: VO (vo_v5_106.wav at +4 s) + user music cues placed like the reference (bed under voice ~-22 dB,
swells in pauses, impact + hard silence) + SFX at ~30% of voice RMS. Times in VO seconds."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000; A0 = 123.5; END_P = 267.1; TOTAL = END_P - A0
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
  ('Kevin_MacLeod_-_Distant_Tension.mp3', 2.0, 123.5, 148.3, -30, 6, 1.0, 0.5),
  ('Patrick_Patrikios_-_The_Awakening.mp3', 0.0, 148.2, 166.8, -28, 6, 0.3, 0.6),
  ('Aaron_Kenny_-_Dark_Alley_Deals.mp3', 0.0, 166.6, 215.2, -29, 6, 0.5, 0.6),
  ('Audionautix_-_High_Tension_1.mp3', 0.0, 215.0, 246.5, -29, 6, 0.6, 0.5),
  ('Classical_Lullaby_-_Dark_Ambient_Tension.mp3', 30.0, 246.3, 267.1, -29, 7, 0.8, 0.4),
]
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in CUES:
    x = load(MU + f); i0 = int(off * SR); L = S(b) - S(a); seg = x[i0:i0 + L]
    seg = np.pad(seg, ((0, L - len(seg)), (0, 0)))
    seg = seg / rms(seg[np.abs(seg).max(1) > 1e-3]) * vr
    g = 10 ** ((lev + sw * (1 - spk[S(a):S(b)])) / 20)
    e = np.ones(L); k = int(fi * SR); e[:k] = np.linspace(0, 1, k) ** 2; k = int(fo * SR); e[-k:] *= np.linspace(1, 0, k) ** 1.5
    M[S(a):S(b)] += seg * (g * e)[:, None]
STAMPS = [129.3, 141.6, 148.7, 159.2, 169.9, 186.6, 202.2, 215.7, 229.6, 234.7, 236.7, 256.4, 265.2]
SFX = [(t, 'stamp', 1.1) for t in STAMPS] + [(t, 'thud', 0.8) for t in STAMPS] + [(t, 'SUB', 0.9) for t in STAMPS]
CUTS = [131.3, 135.4, 141.0, 148.3, 151.9, 155.1, 161.0, 166.7, 172.7, 178.2, 185.6, 192.1, 197.2, 204.3, 209.9, 215.1, 228.0, 231.9, 238.0, 240.4, 246.4, 255.2, 262.0]
SFX += [(t - 0.15, 'whoosh_soft', 0.5) for t in CUTS]
SFX += [(123.8, 'pop_soft', 0.5), (124.8, 'pop_soft', 0.5), (124.5, 'slide', 0.5), (125.4, 'slide', 0.5)]
SFX += [(126.4 + i * 0.75, 'pop_soft', 0.4) for i in range(3)]
SFX += [(148.3, 'crowd', 0.8), (149.6, 'rumble', 1.0), (150.2, 'impact', 0.8)]                  # statue falls
SFX += [(152.0, 'rattle', 0.5)]                                                                # chained gate
SFX += [(155.6, 'swish', 0.5), (159.0, 'cash', 0.6)]
SFX += [(161.3, 'cash', 0.6), (164.0, 'pop_soft', 0.5)]
SFX += [(167.4, 'sting', 0.6), (173.2, 'pop_soft', 0.45), (175.9, 'pop_soft', 0.45)]
SFX += [(178.4, 'pop_soft', 0.4), (178.6, 'slide', 0.35), (182.2, 'pop_soft', 0.4), (182.4, 'riser', 0.5)]
SFX += [(t, 'pop', 0.45) for t in (188.3, 189.3, 190.3)]
SFX += [(192.4, 'pop_soft', 0.45), (194.0, 'pop_soft', 0.45)]
SFX += [(197.4, 'crowd', 0.35), (199.6, 'cash', 0.5), (201.2, 'cash', 0.5)]
SFX += [(205.3, 'cash', 0.6), (207.1, 'coin', 0.5)]
SFX += [(210.1, 'pop_soft', 0.35), (211.6, 'pop_soft', 0.35), (213.1, 'pop_soft', 0.35)]
SFX += [(t, 'pop', 0.45) for t in (218.7, 219.6, 220.6)] + [(t, 'thud', 0.8) for t in (222.0, 223.1)] + [(225.6, 'impact', 0.9)]
SFX += [(228.4, 'coins', 0.5)]
SFX += [(232.0, 'paper', 0.5), (238.0, 'cash', 0.5)]
SFX += [(240.4, 'crowd', 0.7)]
SFX += [(247.0, 'rattle', 0.5), (251.2, 'slide', 0.4)]
SFX += [(255.4, 'pop', 0.4), (258.0, 'pop_soft', 0.4), (258.4, 'slide', 0.4), (259.8, 'buzz_wrong', 0.35)]
SFX += [(262.2, 'paper', 0.7), (263.4, 'type', 0.4)]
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
sf.write(A + 'audio/b1/p2_mix.wav', out, SR, subtype='PCM_24')
mr = M[np.abs(M).max(1) > 1e-4]
print('ok', round(TOTAL, 2), 'voice', round(20 * np.log10(vr), 1), 'music', round(20 * np.log10(rms(mr)), 1))
