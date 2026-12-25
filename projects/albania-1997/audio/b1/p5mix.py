#!/usr/bin/env python3
"""B1 mix: VO (vo_v5_106.wav at +4 s) + user music cues placed like the reference (bed under voice ~-22 dB,
swells in pauses, impact + hard silence) + SFX at ~30% of voice RMS. Times in VO seconds."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000; A0 = 415.9; END_P = 508.6; TOTAL = END_P - A0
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
  ('Patrick_Patrikios_-_The_Awakening.mp3', 0.0, 415.9, 431.6, -29, 6, 0.4, 0.5),
  ('Myuu_-_Tension_Nonstop.mp3', 10.0, 431.4, 466.3, -29, 6, 0.4, 0.6),
  ('Kevin_MacLeod_-_Distant_Tension.mp3', 0.0, 466.1, 498.1, -29, 6, 0.5, 0.5),
  ('Kevin_MacLeod_-_Impact_Prelude.mp3', 0.0, 497.9, 508.6, -28, 6, 0.4, 0.8),
]
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in CUES:
    x = load(MU + f); i0 = int(off * SR); L = S(b) - S(a); seg = x[i0:i0 + L]
    seg = np.pad(seg, ((0, L - len(seg)), (0, 0)))
    seg = seg / rms(seg[np.abs(seg).max(1) > 1e-3]) * vr
    g = 10 ** ((lev + sw * (1 - spk[S(a):S(b)])) / 20)
    e = np.ones(L); k = int(fi * SR); e[:k] = np.linspace(0, 1, k) ** 2; k = int(fo * SR); e[-k:] *= np.linspace(1, 0, k) ** 1.5
    M[S(a):S(b)] += seg * (g * e)[:, None]
STAMPS = [423.5, 431.8, 432.9, 463.6, 491.5, 495.6, 507.8]
SFX = [(t, 'stamp', 1.1) for t in STAMPS] + [(t, 'thud', 0.8) for t in STAMPS] + [(t, 'SUB', 0.9) for t in STAMPS]
CUTS = [423.3, 426.9, 431.5, 437.3, 443.3, 448.1, 456.7, 466.2, 472.0, 481.2, 485.8, 491.3, 498.0, 506.4]
SFX += [(t - 0.15, 'whoosh_soft', 0.5) for t in CUTS]
SFX += [(416.3, 'pop_soft', 0.4), (416.6, 'pop_soft', 0.4), (420.6, 'swish', 0.5), (424.3, 'pop', 0.5), (425.6, 'pop_soft', 0.4)]
SFX += [(427.5, 'coin', 0.5), (428.6, 'coin', 0.5), (429.7, 'coin', 0.5), (427.1, 'pop_soft', 0.35), (428.4, 'pop_soft', 0.35), (429.7, 'pop_soft', 0.35)]
SFX += [(431.5, 'crowd', 0.6), (434.6, 'pop_soft', 0.35), (437.3, 'wind', 0.4), (441.0, 'chime_down', 0.3)]
SFX += [(443.6, 'pop', 0.4), (445.4, 'cash', 0.4), (448.3, 'pop', 0.4), (450.6, 'tick', 0.4), (454.0, 'cash', 0.45)]
SFX += [(457.2, 'slide', 0.4), (461.4, 'slide', 0.6), (466.4, 'pop_soft', 0.4), (468.6, 'pop_soft', 0.4)]
SFX += [(472.3, 'ding', 0.35), (474.9, 'ding', 0.35), (478.6, 'ding', 0.35), (472.0, 'pop_soft', 0.35), (474.9, 'pop_soft', 0.35), (478.6, 'pop_soft', 0.35)]
SFX += [(482.6, 'impact', 0.6), (482.7, 'pop_soft', 0.35)]
SFX += [(486.2 + i * 0.3, 'tick', 0.3) for i in range(0, 15, 3)]
SFX += [(492.0, 'paper', 0.6)]
SFX += [(500.9, 'ding', 0.45), (502.9, 'ding', 0.45), (504.5, 'ding', 0.45), (498.3, 'pop_soft', 0.35)]
SFX += [(506.8, 'swish', 0.5)]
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
sf.write(A + 'audio/b1/p5_mix.wav', out, SR, subtype='PCM_24')
mr = M[np.abs(M).max(1) > 1e-4]
print('ok', round(TOTAL, 2), 'voice', round(20 * np.log10(vr), 1), 'music', round(20 * np.log10(rms(mr)), 1))
