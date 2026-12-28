#!/usr/bin/env python3
"""34 s sample mix: voice (untouched timing) + music bed + SFX at ~30% of voice level. Times in seconds."""
import os, subprocess, numpy as np
SR = 48000; R = '/home/user/ai-step-documentry-vifdeo/projects/'; MU = R + 'albania-1997/music/'; FX = R + 'germany-hyperinflation/studio/public/sfx/'
OUT = '/tmp/claude-0/s/710689252926/scratchpad/mixS.wav'; T = 33.95; n = int(T * SR); rng = np.random.default_rng(4)
def load(p, *a): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
def ma(x, w): c = np.cumsum(np.insert(np.pad(x, (w // 2, w - w // 2 - 1), 'edge'), 0, 0)); return (c[w:] - c[:-w]) / w
def band(x, lo, hi): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F * np.exp(-(lo / np.maximum(f, 1)) ** 4) * np.exp(-(f / hi) ** 4), len(x))
V = load(R + 'railway-1853/audio/vo.wav', '-t', '33.62'); k = int(.18 * SR); V[-k:] *= np.linspace(1, 0, k)[:, None]; V = np.pad(V, ((0, n), (0, 0)))[:n]
vr = rms(V[np.abs(V).max(1) > .02]); spk = np.clip(ma(np.clip(ma(np.abs(V).max(1), int(.2 * SR)) / (vr * .45), 0, 1), int(.5 * SR)) * 1.4, 0, 1)
M = np.zeros((n, 2))
for f, off, a, b, lev, sw, fi, fo in [('Kevin_MacLeod_-_Distant_Tension.mp3', 12, 0, 12.6, -27, 6, .5, .5), ('Patrick_Patrikios_-_The_Awakening.mp3', 30, 12.4, 23.6, -25, 6, .3, .4), ('Audionautix_-_High_Tension_1.mp3', 80, 23.4, 27.3, -25, 6, .1, .3), ('Classical_Lullaby_-_Dark_Ambient_Tension.mp3', 20, 27.1, T, -25, 7, .3, .9)]:
    x = load(MU + f, '-ss', str(off), '-t', str(b - a)); i = int(a * SR); L = min(len(x), n - i); x = x[:L] / rms(x[:L]) * vr; e = np.ones(L); q = int(fi * SR); e[:q] = np.linspace(0, 1, q); q = int(fo * SR); e[-q:] *= np.linspace(1, 0, q)
    M[i:i + L] += x * (10 ** ((lev + sw * (1 - spk[i:i + L])) / 20) * e)[:, None]
def sub(): t = np.arange(int(1.6 * SR)) / SR; return np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-t * 9)) / SR) * np.exp(-t * 3)
def blast(): t = np.arange(int(2.6 * SR)) / SR; return band(rng.standard_normal(len(t)), 30, 900) * np.exp(-t * 2.4) * 3 + band(rng.standard_normal(len(t)), 800, 6000) * np.exp(-t * 14)
def chuff(d, r0, r1):
    N = int(d * SR); o = np.zeros(N); t = 0
    while t < d - .3: q = np.arange(int(.26 * SR)) / SR; i = int(t * SR); o[i:i + len(q)] += (band(rng.standard_normal(len(q)), 180, 2200) * np.exp(-q * 15) * np.minimum(1, q * 90))[:N - i]; t += 1 / (r0 + (r1 - r0) * t / d)
    return o
def whistle(d): t = np.arange(int(d * SR)) / SR; e = np.minimum(1, t * 12) * np.minimum(1, (d - t) * 5); w = 1 + .004 * np.sin(2 * np.pi * 5 * t); return (sum(a * np.sin(2 * np.pi * np.cumsum(f * w) / SR) for f, a in [(622, 1), (740, .8), (932, .6), (1244, .25)]) + band(rng.standard_normal(len(t)), 600, 5000) * .5) * e
def fire(d): N = int(d * SR); o = band(rng.standard_normal(N), 60, 500) * .3; [o.__setitem__(slice(i, i + 200), o[i:i + 200] + rng.standard_normal(200) * np.exp(-np.arange(200) / 40) * rng.uniform(.5, 2)) for i in rng.integers(0, N - 300, int(d * 11))]; e = np.ones(N); e[:4000] = np.linspace(0, 1, 4000); e[-4000:] = np.linspace(1, 0, 4000); return o * e
S = np.zeros((n + 5 * SR, 2)); LOG = []
def put(t, s, g, d=None, pan=0):
    x = s if isinstance(s, np.ndarray) else load(FX + s + '.wav')
    if x.ndim == 1: x = np.repeat(x[:, None], 2, 1)
    if d: x = x[:int(d * SR)].copy(); q = min(len(x), int(.25 * SR)); x[-q:] *= np.linspace(1, 0, q)[:, None]
    a = np.abs(x).max(1); x = x / rms(x[a > a.max() * .08]) * vr * .3 * g; i = int(max(0, t) * SR); x = x[:len(S) - i]; S[i:i + len(x)] += x * [1 - max(0, pan), 1 + min(0, pan)]
C = dict(b=2.0, c=3.767, d=6.2, e=9.967, f=12.5, g=16.2, h=19.0, i=21.3, j=23.467, k=27.167, l=30.0); boom = C['j'] + 2.45
for t in C.values(): put(t - .13, 'whoosh_soft', .55)
put(0, fire(2), .35); put(2.25, 'pop', .5)
for t0, m in [(.1, 5), (.4, 8), (.7, 12)]: [put(C['c'] + t0 + i * .07 + .17, 'coin', .32) for i in range(0, m, 2)]
put(C['d'] + .2, 'pop', .55); put(C['d'] + .87, 'pop', .55); put(C['d'] + .75, 'slide', .5); put(C['d'] + 2.47, 'stamp', 1.2); put(C['d'] + 2.47, sub(), .8)
put(C['e'], fire(2.5), .4); put(C['f'], 'crowd', .55, 3.9); put(C['f'] + .05, whistle(1.0), .5, pan=-.3); put(C['f'], chuff(3.7, 2.2, 3.4), .75, pan=-.2)
put(C['g'], chuff(2.85, 3.6, 5), 1.1); put(C['g'], 'rumble', .7, 2.8)
put(C['h'] + .1, 'pop', .5, pan=.3); put(C['h'] + .4, 'swish', .45); put(C['h'] + 1.45, 'pop', .5, pan=-.3); put(C['h'] + 1.95, 'coin', .7, pan=-.3)
put(C['i'], fire(2.1), .5); put(C['i'] + .5, 'coins', .45)
put(C['j'], fire(3.6), .45)
for h, g in [(.356, .4), (.684, .65), (1.406, .4), (1.634, .65)]: put(C['j'] + h, 'knock', g)   # frames where the hammers land
put(boom, blast(), 2.3); put(boom, sub(), 1.8); put(boom + .1, 'rumble', 1.1, 1.6)
put(C['k'] + .15, 'paper', .6); put(C['k'] + .3, 'thud', .7); put(C['l'], 'wind', .7, 3.9)
D = V + M + S[:n]; q = int(.45 * SR); D[-q:] *= np.linspace(1, 0, q)[:, None]
raw = OUT + '.f32'; D.astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-af', 'alimiter=limit=0.84:level=false', OUT], check=True); os.remove(raw)
print('voice rms', round(20 * np.log10(vr), 1), 'music under voice', round(20 * np.log10(rms(M[spk > .9]) / vr), 1), 'sfx', round(20 * np.log10(rms(S[:n]) / vr), 1), 'peak', round(np.abs(D).max(), 2))
