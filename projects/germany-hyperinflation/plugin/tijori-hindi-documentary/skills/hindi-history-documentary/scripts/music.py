#!/usr/bin/env python3
"""Synthesized documentary music bed (original, royalty-free). Usage: music.py sections.json out.wav
sections.json: {"total": seconds, "sections": [[start, end, mood], ...], "hits": [t, ...], "stops": [[t0, t1], ...]}
moods: drone, tense, sad, curious, warm, dark, nostalgic, war, march, machine, build, grief, hope, epic"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
SR = 48000
rng = np.random.default_rng(7)
N = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n, o): return 440 * 2 ** ((N[n] + 12 * (o - 4) - 9) / 12)
def chord(root, kind, o=3):
    iv = {'m': [0, 3, 7, 12], 'M': [0, 4, 7, 12], 's': [0, 5, 7, 12], 'm7': [0, 3, 7, 10]}[kind]
    r = hz(root, o); return [r * 2 ** (i / 12) for i in iv]
def env(n, a, r):
    e = np.ones(n); a = min(int(a * SR), n // 2); r = min(int(r * SR), n // 2)
    if a: e[:a] = np.linspace(0, 1, a) ** 2
    if r: e[-r:] *= np.linspace(1, 0, r) ** 2
    return e
def lp(x, fc):
    return sosfilt(butter(2, fc / (SR / 2), 'low', output='sos'), x)
def hp(x, fc):
    return sosfilt(butter(2, fc / (SR / 2), 'high', output='sos'), x)
def pad(fs, dur, bright=1200, a=1.5, r=1.5):
    n = int(dur * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for f in fs:
        for d in (-0.12, 0.0, 0.13):
            ff = f * 2 ** (d / 12)
            for h in range(1, 6): x += np.sin(2 * np.pi * ff * h * t + rng.random() * 6) / h ** 1.6
    x = lp(x, bright) * env(n, a, r) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * t))
    return x / (len(fs) * 6)
def pluck(f, dur=1.6, damp=0.996):
    n = int(dur * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = damp * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return lp(out, 3000) * env(n, 0.002, 0.3) * 0.5
def keys(f, dur=2.5):
    n = int(dur * SR); t = np.arange(n) / SR
    x = sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.2 + h * 0.9)) / h ** 1.3 for h in range(1, 7))
    return x * env(n, 0.004, 0.4) * 0.35
def boom(dur=2.2, f0=58):
    n = int(dur * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * (f0 * t + 30 * (1 - np.exp(-t * 18)) / 18)) * np.exp(-t * 2.2)
    x += lp(rng.standard_normal(n), 400) * np.exp(-t * 9) * 0.5
    return x * 0.9
def taiko(dur=0.9):
    n = int(dur * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * (75 * t + 60 * (1 - np.exp(-t * 30)) / 30)) * np.exp(-t * 7) + lp(rng.standard_normal(n), 900) * np.exp(-t * 25) * 0.4) * 0.6
def tick(dur=0.08):
    n = int(dur * SR); return hp(rng.standard_normal(n), 3000) * np.exp(-np.arange(n) / SR * 90) * 0.18
def snare(dur=0.25):
    n = int(dur * SR); t = np.arange(n) / SR
    return (hp(rng.standard_normal(n), 1500) * np.exp(-t * 22) * 0.25 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * 0.2)
def heart(dur=0.6):
    n = int(dur * SR); t = np.arange(n) / SR
    a = np.sin(2 * np.pi * 50 * t) * np.exp(-t * 14); b = np.zeros(n); k = int(0.22 * SR); b[k:] = a[:n - k] * 0.7
    return (a + b) * 0.7
def riser(dur):
    n = int(dur * SR); t = np.arange(n) / SR
    x = lp(rng.standard_normal(n), 6000) * (t / dur) ** 2.5 * 0.25
    x += np.sin(2 * np.pi * (110 * t + 220 * t * t / dur)) * (t / dur) ** 2 * 0.15
    return x
def add(buf, x, at, g=1.0):
    i = int(at * SR)
    if i >= len(buf) or i + len(x) <= 0: return
    j = min(len(buf), i + len(x)); buf[max(0, i):j] += g * x[max(0, -i):j - i]

PROG = {
  'drone': ([('D', 'm')], 8, 500), 'tense': ([('D', 'm'), ('Eb', 'M')], 6, 700), 'sad': ([('D', 'm'), ('Bb', 'M'), ('F', 'M'), ('C', 'M')], 4, 1100),
  'curious': ([('F', 'M'), ('C', 'M'), ('D', 'm'), ('Bb', 'M')], 3.2, 1500), 'warm': ([('F', 'M'), ('C', 'M'), ('D', 'm'), ('Bb', 'M')], 4, 1300),
  'dark': ([('D', 'm'), ('Bb', 'M'), ('G', 'm'), ('A', 'M')], 5, 600), 'nostalgic': ([('F', 'M'), ('D', 'm'), ('Bb', 'M'), ('C', 'M')], 3.6, 1500),
  'war': ([('D', 'm'), ('Bb', 'M'), ('C', 'M'), ('A', 'M')], 3.2, 900), 'march': ([('D', 'm'), ('F', 'M'), ('C', 'M'), ('A', 'M')], 3.2, 1100),
  'machine': ([('D', 'm'), ('D', 'm7'), ('Bb', 'M'), ('A', 'M')], 3.2, 900), 'build': ([('D', 's'), ('D', 'm')], 4, 1000),
  'grief': ([('D', 'm'), ('G', 'm'), ('Bb', 'M'), ('A', 'M')], 5, 700), 'hope': ([('Bb', 'M'), ('F', 'M'), ('C', 'M'), ('D', 'm')], 4, 1600),
  'epic': ([('D', 'm'), ('Bb', 'M'), ('F', 'M'), ('C', 'M')], 3.2, 1600)}
GAIN = {'drone': .7, 'tense': .8, 'sad': .75, 'curious': .7, 'warm': .75, 'dark': .8, 'nostalgic': .7, 'war': .9, 'march': .85, 'machine': .85, 'build': .85, 'grief': .75, 'hope': .8, 'epic': .95}

def section(mood, dur):
    n = int(dur * SR) + SR * 3; L = np.zeros(n); R = np.zeros(n)
    prog, bar, bright = PROG[mood]; t = 0.0; i = 0
    while t < dur + 0.5:
        root, kind = prog[i % len(prog)]; fs = chord(root, kind, 3)
        p = pad(fs, bar + 1.6, bright, a=1.2 if mood not in ('war', 'march', 'machine') else 0.4, r=1.4)
        add(L, p, t); add(R, np.roll(p, 300), t)
        bass = pad([chord(root, kind, 2)[0]], bar + 1.2, 300, 0.3, 1.0) * 1.4; add(L, bass, t); add(R, bass, t)
        beat = bar / 8
        if mood in ('sad', 'grief', 'nostalgic'):
            for k, idx in enumerate([0, 2, 1, 3, 2, 1, 3, 2] if mood != 'nostalgic' else [0, 1, 2, 3, 2, 1, 2, 3]):
                f = chord(root, kind, 4)[idx]; x = keys(f, 2.0) * (0.55 if mood != 'nostalgic' else 0.45)
                add(L, x, t + k * beat, 0.9 if k % 2 else 0.6); add(R, x, t + k * beat, 0.6 if k % 2 else 0.9)
        if mood in ('curious', 'warm', 'hope'):
            for k in range(8):
                if mood == 'curious' or k % 2 == 0:
                    f = chord(root, kind, 4 if mood != 'hope' else 5)[(k * 3) % 4]; x = pluck(f, 1.2) * 0.6
                    add(L, x, t + k * beat, 0.8); add(R, x, t + k * beat + 0.01, 0.6)
        if mood in ('war', 'epic'):
            for k in range(8):
                if k in (0, 3, 4, 6): add(L, taiko(), t + k * beat, 0.9 if k == 0 else 0.6); add(R, taiko(), t + k * beat, 0.9 if k == 0 else 0.6)
        if mood == 'march':
            for k in range(16):
                add(L, snare(), t + k * beat / 2, 0.5 if k % 4 else 0.9); add(R, snare(), t + k * beat / 2, 0.5 if k % 4 else 0.9)
            add(L, taiko(), t, 0.7); add(R, taiko(), t, 0.7)
        if mood in ('machine', 'build'):
            for k in range(16):
                add(L, tick(), t + k * beat / 2, 1.0 if k % 2 == 0 else 0.5); add(R, tick(), t + k * beat / 2 + 0.005, 0.5 if k % 2 == 0 else 1.0)
            for k in range(8):
                f = chord(root, kind, 3)[0] * (2 if k % 2 else 1); x = pluck(f, 0.5, 0.99) * 0.5; add(L, x, t + k * beat); add(R, x, t + k * beat)
        if mood in ('tense', 'dark', 'drone'):
            if mood == 'tense':
                for k in range(0, 8, 4): add(L, heart(), t + k * beat, 0.7); add(R, heart(), t + k * beat, 0.7)
            sh = np.sin(2 * np.pi * chord(root, kind, 6)[1] * np.arange(int((bar + 1) * SR)) / SR) * env(int((bar + 1) * SR), 1.5, 1.5) * 0.025
            add(L, sh, t); add(R, -sh, t)
        t += bar; i += 1
    g = GAIN[mood]; return L[:n] * g, R[:n] * g

def main():
    spec = json.load(open(sys.argv[1])); total = spec['total']; n = int(total * SR) + SR
    L = np.zeros(n); R = np.zeros(n); xf = 1.2
    for (a, b, mood) in spec['sections']:
        l, r = section(mood, b - a + xf); m = len(l); e = np.ones(m)
        k = int(xf * SR); e[:k] = np.linspace(0, 1, k); ke = int((b - a + xf) * SR); e[ke - k:ke] *= np.linspace(1, 0, k); e[ke:] = 0
        add(L, l * e, a - xf / 2); add(R, r * e, a - xf / 2)
    for t in spec.get('hits', []):
        x = boom(); add(L, x, t, 0.8); add(R, x, t, 0.8)
    for (t0, t1) in spec.get('risers', []):
        x = riser(t1 - t0); add(L, x, t0); add(R, x[::1] * 0.95, t0)
    for (t0, t1) in spec.get('stops', []):
        a, b = int(t0 * SR), int(t1 * SR); k = int(0.05 * SR)
        L[a:a + k] *= np.linspace(1, 0, k); R[a:a + k] *= np.linspace(1, 0, k); L[a + k:b] = 0; R[a + k:b] = 0
    # reverb (hall)
    ir_n = int(2.8 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 2.4); ir = lp(ir, 5000); ir /= np.abs(ir).sum() ** 0.5 * 4
    wl = fftconvolve(L, ir)[:n]; wr = fftconvolve(R, np.roll(ir, 211))[:n]
    L = L * 0.75 + wl * 0.6; R = R * 0.75 + wr * 0.6
    st = np.stack([L, R], 1); st = st[:int(total * SR)]
    st *= 0.5 / (np.sqrt(np.mean(st ** 2)) * 4 + 1e-9)
    pk = np.abs(st).max();  st = st / pk * 0.9 if pk > 0.9 else st
    e = np.ones(len(st)); k = int(1.0 * SR); e[-k:] = np.linspace(1, 0, k); st *= e[:, None]
    sf.write(sys.argv[2], st, SR, subtype='PCM_24'); print('music', total, 's ->', sys.argv[2])
main()
