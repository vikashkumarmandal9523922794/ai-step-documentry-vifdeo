#!/usr/bin/env python3
"""B1 mix: VO (vo_v5_106.wav at +4 s) + user music cues placed like the reference (bed under voice ~-22 dB,
swells in pauses, impact + hard silence) + SFX at ~30% of voice RMS. Times in VO seconds."""
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR = 48000; D = 4.0; NEW_END = 125.0; TOTAL = NEW_END + D + 0.2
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
n = int(TOTAL * SR); S = lambda v: int((mp(v) + D) * SR) if v >= 0 else int((v + D) * SR)
vo = load(A + 'deliver/VO_1.1x_amplified.mp3')[:int(NEW_END * SR)]
V = np.zeros((n, 2)); V[int(D * SR):int(D * SR) + len(vo)] = vo
act = V[np.abs(V).max(1) > 0.02]; vr = rms(act)
env = ma(np.abs(V).max(1), int(0.2 * SR)); sp = np.clip(env / (vr * 0.45), 0, 1)
spk = ma(np.maximum.accumulate(sp[::-1])[::-1] * 0 + sp, int(0.5 * SR))  # smoothed speech presence
spk = np.clip(ma(spk, int(0.3 * SR)) * 1.4, 0, 1)
# music cues: (file, file_offset_s, vo_start, vo_end, level_dB_vs_voice_under_speech, swell_dB_in_pauses, fade_in, fade_out)
CUES = [
  ('Myuu_-_Tension_Nonstop.mp3', 0.0, -1.2, 29.9, -28, 7, 1.5, 0.6),
  ('Audionautix_-_Rock_Intro_4.mp3', 0.0, 31.70, 35.3, -14, 0, 0.02, 0.8),
  ('Kevin_MacLeod_-_Distant_Tension.mp3', 59.0, 35.4, 69.3, -29, 7, 1.2, 0.4),
  ('Kevin_MacLeod_-_Hitman.mp3', 49.0, 68.9, 82.15, -27, 6, 0.4, 0.03),
  ('Classical_Lullaby_-_Dark_Ambient_Tension.mp3', 12.0, 82.75, 99.4, -30, 7, 1.0, 0.6),
  ('Kevin_MacLeod_-_Impact_Prelude.mp3', 0.0, 99.5, END, -29, 7, 1.5, 1.2),
]
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in CUES:
    x = load(MU + f); i0 = int(off * SR); L = S(b) - S(a); seg = x[i0:i0 + L]
    seg = np.pad(seg, ((0, L - len(seg)), (0, 0)))
    seg = seg / rms(seg[np.abs(seg).max(1) > 1e-3]) * vr
    g = 10 ** ((lev + sw * (1 - spk[S(a):S(b)])) / 20)
    e = np.ones(L); k = int(fi * SR); e[:k] = np.linspace(0, 1, k) ** 2; k = int(fo * SR); e[-k:] *= np.linspace(1, 0, k) ** 1.5
    M[S(a):S(b)] += seg * (g * e)[:, None]
# SFX: (vo_time, name, gain)
SFX = [(-3.9, 'paper', .6)]
STAMPS = [2.2, 6.0, 14.0, 19.5, 22.2, 25.2, 31.75, 52.4, 53.7, 64.1, 76.2, 81.6, 105.9, 107.3, 110.4, 112.9, 129.1, 46.45, 48.05, 49.45]
SFX += [(t, 'stamp', 1.1) for t in STAMPS] + [(t, 'thud', 0.8) for t in STAMPS] + [(t, 'SUB', 0.9) for t in STAMPS]
CUTS = [3.92, 9.09, 16.0, 21.59, 26.75, 29.65, 35.34, 40.39, 44.85, 50.09, 52.94, 58.98, 63.51, 69.14, 76.81, 86.19, 93.27, 99.62, 108.04, 114.36, 122.1]
SFX += [(t - 0.15, 'whoosh_soft', 0.55) for t in CUTS]
SFX += [(0.25 + i * 0.35, 'coin', 0.45) for i in range(6)]                       # coin stacks
SFX += [(4.8, 'rattle', 0.5), (11.8, 'tick', 0.5), (84.3, 'tick', 0.5), (124.8, 'rattle', 0.4)]  # counters start
SFX += [(9.1, 'sea', 0.9), (11.0, 'rumble', 0.8)]                                  # boat
SFX += [(29.75 + i * 0.12, 'tick', 0.35) for i in range(13)]                       # rewind 1997 -> 1996
SFX += [(108.15 + i * 0.1, 'tick', 0.35) for i in range(12)]                       # rewind -> 1944
SFX += [(17.5, 'pop_soft', 0.5)]
SFX += [(t + 0.22, 'slide', 0.45) for t in (45.4, 47.0, 48.4)]   # red marker circles
SFX += [(110.6 + i * 0.25, 'tick', 0.3) for i in range(14)]   # 1944 -> 1985 counter
SFX += [(77.0, 'wind', 0.7)]
SFX += [(60.48, 'pop_soft', 0.5), (60.73, 'pop_soft', 0.5), (61.55, 'buzz_wrong', 0.35)]
SFX += [(64.4 + i * 0.32, 'knock', 0.7) for i in range(5)]   # empty checkpoint
SFX += [(36.9, 'shutter', 0.6)]                                                    # print opens
SFX += [(64.15, 'knock', 1.0), (64.75, 'knock', 0.9), (65.4, 'knock', 0.8)]
SFX += [(69.3, 'crowd', 0.9), (76.16, 'impact', 1.1)]
SFX += [(80.86, 'slide', 0.5), (98.81, 'impact', 0.9), (82.14, 'impact', 1.0)]
SFX += [(86.3, 'heart', 0.6), (89.0, 'heart', 0.5)]
SFX += [(118.6, 'buzz_wrong', 0.45), (120.0, 'buzz_wrong', 0.45), (121.7, 'buzz_wrong', 0.45)]
SFX += [(124.6 + i * 0.35, 'pop_soft', 0.35) for i in range(6)]
SFX += [(122.1, 'wind', 0.7)]
def sub():
    tt = np.arange(int(0.9 * SR)) / SR; f = 70 * np.exp(-tt * 3) + 38
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 5.5); return np.repeat(y[:, None], 2, 1)
X = np.zeros((n, 2))
for t, name, gn in SFX:
    x = sub() if name == 'SUB' else load(SFXD + name + '.wav'); m = np.abs(x).max(1) > 0.01
    x = x / (rms(x[m]) if m.any() else 1) * vr * 0.30 * gn
    if name in ('sea', 'crowd', 'wind'):
        L = {'sea': 6.9, 'crowd': 7.5, 'wind': 8}[name]; x = x[:int(L * SR)]; e = np.ones(len(x)); k = int(0.8 * SR); e[:k] = np.linspace(0, 1, k); e[-k:] *= np.linspace(1, 0, k); x *= e[:, None] * 0.6
    i = S(t); j = min(n, i + len(x)); X[i:j] += x[:j - i]
# hard silence after the big boom (reference: impact then ~0.5 s nothing) - music only
M[S(82.15):S(82.15) + int(0.5 * SR)] = 0
out = V + M + X; pk = np.abs(out).max()
if pk > 0.98: out *= 0.98 / pk
sf.write(A + 'audio/b1/b15_mix.wav', out, SR, subtype='PCM_24')
mr = M[np.abs(M).max(1) > 1e-4]
print('ok', round(TOTAL, 2), 'voice', round(20 * np.log10(vr), 1), 'music', round(20 * np.log10(rms(mr)), 1))
