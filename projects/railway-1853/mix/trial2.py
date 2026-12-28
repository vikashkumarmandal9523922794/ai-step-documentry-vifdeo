#!/usr/bin/env python3
"""34 s sample mix: voice (untouched timing) + music bed + SFX at ~30% of voice level. Times in seconds."""
import os, subprocess, numpy as np
SR = 48000; R = '/home/user/ai-step-documentry-vifdeo/projects/'; MU = R + 'albania-1997/music/'; FX = R + 'germany-hyperinflation/studio/public/sfx/'
OUT = '/tmp/claude-0/s/710689252926/scratchpad/mix2.wav'; T = 19.1; n = int(T * SR); rng = np.random.default_rng(4)
def load(p, *a): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
def ma(x, w): c = np.cumsum(np.insert(np.pad(x, (w // 2, w - w // 2 - 1), 'edge'), 0, 0)); return (c[w:] - c[:-w]) / w
def band(x, lo, hi): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F * np.exp(-(lo / np.maximum(f, 1)) ** 4) * np.exp(-(f / hi) ** 4), len(x))
V = load(R + 'railway-1853/audio/vo.wav', '-t', '19.05'); k = int(.18 * SR); V[-k:] *= np.linspace(1, 0, k)[:, None]; V = np.pad(V, ((0, n), (0, 0)))[:n]
vr = rms(V[np.abs(V).max(1) > .02]); spk = np.clip(ma(np.clip(ma(np.abs(V).max(1), int(.2 * SR)) / (vr * .45), 0, 1), int(.5 * SR)) * 1.4, 0, 1)
M = np.zeros((n, 2)); x = load(R + 'railway-1853/music/el_trial2.mp3')[:n]; x = np.pad(x, ((0, n - len(x)), (0, 0))); x = x / rms(x) * vr
g = 10 ** ((-25 + 6 * (1 - spk)) / 20); e = np.ones(n); q = int(.8 * SR); e[-q:] = np.linspace(1, 0, q); M = x * (g * e)[:, None]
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
C = dict(b=3.767, c=6.2, d=9.967, e=12.5)
for t in C.values(): put(t - .13, 'whoosh_soft', .5)
put(0, fire(C['e']), .3)                       # candle in the office
R2 = np.random.default_rng(7)
for t in sorted(R2.uniform(.25, 1.9, 9)): put(C['b'] + t, 'coin', .3, pan=-.2)    # stacks rising
put(C['c'] + .62, 'paper', .5); put(C['c'] + 1.0, 'tick', .3); put(C['c'] + 1.9, 'thud', .35)   # slip lands, pan sinks
put(C['d'] + .35, 'swish', .3)                   # sahib leans in
put(C['e'] - .5, 'riser', .45, .6); put(C['e'], sub(), .8)
put(C['e'], 'crowd', .5, 6.6); put(C['e'] + .1, whistle(1.1), .45, pan=-.4); put(C['e'], chuff(6.4, 3.4, 1.2), .7, pan=-.3); put(C['e'], 'rumble', .5, 4.2)
D = V + M + S[:n]; q = int(.5 * SR); D[-q:] *= np.linspace(1, 0, q)[:, None]
raw = OUT + '.f32'; D.astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-af', 'alimiter=limit=0.84:level=false', OUT], check=True); os.remove(raw)
print('voice rms', round(20 * np.log10(vr), 1), 'music under voice', round(20 * np.log10(rms(M[spk > .9]) / vr), 1), 'sfx', round(20 * np.log10(rms(S[:n]) / vr), 1), 'peak', round(np.abs(D).max(), 2))
