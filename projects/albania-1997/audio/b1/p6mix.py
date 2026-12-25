#!/usr/bin/env python3
"""B1 mix: VO (vo_v5_106.wav at +4 s) + user music cues placed like the reference (bed under voice ~-22 dB,
swells in pauses, impact + hard silence) + SFX at ~30% of voice RMS. Times in VO seconds."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000; A0 = 508.6; END_P = 564.0; TOTAL = END_P - A0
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
  ('Audionautix_-_High_Tension_1.mp3', 80.0, 508.6, 539.8, -30, 6, 0.4, 0.6),
  ('Classical_Lullaby_-_Dark_Ambient_Tension.mp3', 20.0, 539.6, 555.9, -28, 7, 0.5, 0.5),
  ('Aakash_Gandhi_-_Eyes_of_Glory.mp3', 0.0, 555.7, 564.0, -26, 6, 0.3, 1.5),
]
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in CUES:
    x = load(MU + f); i0 = int(off * SR); L = S(b) - S(a); seg = x[i0:i0 + L]
    while len(seg) < L: seg = np.concatenate([seg, x[:L - len(seg)]])   # loop a short track, never pad with silence
    seg = seg / rms(seg[np.abs(seg).max(1) > 1e-3]) * vr
    g = 10 ** ((lev + sw * (1 - spk[S(a):S(b)])) / 20)
    e = np.ones(L); k = int(fi * SR); e[:k] = np.linspace(0, 1, k) ** 2; k = int(fo * SR); e[-k:] *= np.linspace(1, 0, k) ** 1.5
    M[S(a):S(b)] += seg * (g * e)[:, None]
STAMPS = [536.5]
SFX = [(t, 'stamp', 1.1) for t in STAMPS] + [(t, 'thud', 0.8) for t in STAMPS] + [(t, 'SUB', 0.9) for t in STAMPS]
CUTS = [513.3, 518.3, 525.2, 533.0, 539.7, 542.6, 546.0, 550.5, 555.8, 558.6, 561.6]
SFX += [(t - 0.15, 'whoosh_soft', 0.5) for t in CUTS]
SFX += [(511.8 + i * 0.133, 'pop_soft', 0.35) for i in range(4)]
SFX += [(513.5, 'pop', 0.45), (518.5, 'pop', 0.45), (525.4, 'pop', 0.45), (533.2, 'pop', 0.45)]
SFX += [(515.0, 'buzz_wrong', 0.35), (527.3, 'type', 0.5), (527.6, 'ding', 0.3), (528.4, 'ding', 0.3)]
SFX += [(533.6 + i * 1.0, 'tick', 0.35) for i in range(3)]
SFX += [(542.8, 'pop_soft', 0.35), (547.4, 'slide', 0.4), (550.8, 'ding', 0.45), (551.3, 'pop', 0.4)]
SFX += [(555.8, 'impact', 0.4), (556.67, 'impact', 0.35), (557.53, 'impact', 0.35)]
SFX += [(559.2, 'pop', 0.45), (561.7, 'chime_up', 0.35)]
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
sf.write(A + 'audio/b1/p6_mix.wav', out, SR, subtype='PCM_24')
mr = M[np.abs(M).max(1) > 1e-4]
print('ok', round(TOTAL, 2), 'voice', round(20 * np.log10(vr), 1), 'music', round(20 * np.log10(rms(mr)), 1))
