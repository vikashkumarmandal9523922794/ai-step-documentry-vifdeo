#!/usr/bin/env python3
"""Full film mix: voice (timing untouched) + music by section + sound effects at 30% of the voice level.
usage: film.py info.json out.wav"""
import json, os, subprocess, sys, numpy as np
SR = 48000; R = '/home/user/ai-step-documentry-vifdeo/projects/'; P = R + 'railway-1853/'; FX = R + 'germany-hyperinflation/studio/public/sfx/'; AL = R + 'albania-1997/music/'
I = json.load(open(sys.argv[1])); OUT = sys.argv[2]; T = I['DUR']; n = int(T * SR); rng = np.random.default_rng(4)
def load(p, *a): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', *a, '-i', p, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float32)
rms = lambda x: float(np.sqrt(np.mean(np.square(x, dtype=np.float64)) + 1e-12))
def ma(x, w): c = np.cumsum(np.insert(np.pad(x.astype(np.float64), (w // 2, w - w // 2 - 1), 'edge'), 0, 0)); return (c[w:] - c[:-w]) / w
def band(x, lo, hi): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F * np.exp(-(lo / np.maximum(f, 1)) ** 4) * np.exp(-(f / hi) ** 4), len(x))
V = load(P + 'audio/full/voice.wav'); V = np.pad(V, ((0, max(0, n - len(V))), (0, 0)))[:n]
V = V.copy(); V[int(604.84 * SR):] *= 10 ** (1.2 / 20)  # the new last part was a little softer
pk = np.abs(V).max(1); vr = rms(V[pk > .02]); spk = np.clip(ma(np.clip(ma(pk, int(.2 * SR)) / (vr * .45), 0, 1), int(.6 * SR)) * 1.4, 0, 1)
# ---- music: (start, end, file, level in dB against the voice while it speaks) ----
m = P + 'music/'; CUES = [(0, 34.2, m + 'mystery.mp3', -21), (34.2, 91.8, AL + 'Kevin_MacLeod_-_Distant_Tension.mp3', -23), (91.8, 141.2, m + 'village.mp3', -21), (141.2, 182.0, m + 'mystery.mp3', -23), (182.0, 270.6, m + 'london.mp3', -23), (270.6, 306.9, m + 'village.mp3', -23), (306.9, 371.9, m + 'london.mp3', -23), (371.9, 425.2, m + 'mystery.mp3', -23), (425.2, 467.4, AL + 'Kevin_MacLeod_-_Distant_Tension.mp3', -23), (467.4, 512.4, m + 'ghat.mp3', -22), (516.0, 568.4, m + 'ghat.mp3', -21), (568.4, 584.7, m + 'mystery.mp3', -22), (584.7, 654.6, m + 'safar.mp3', -20), (654.6, 701.0, m + 'village.mp3', -23), (701.0, T, m + 'safar.mp3', -21)]
OFF = {13: 36, 9: 0, 10: 34, 3: 20, 7: 5, 6: 8, 5: 25, 8: 40, 11: 30, 14: 45}
M = np.zeros((n, 2), np.float32); C = {}
for k, (a, b, p, db) in enumerate(CUES):
    if p not in C:
        x = load(p); w = max(rms(x[i:i + SR * 4]) for i in range(0, max(1, len(x) - SR * 4), SR * 2)); C[p] = x / w
    x = C[p]; x = x[int(OFF.get(k, 0) * SR):]; full = C[p]; q = int(2.5 * SR); need = int((b - a + 1.6) * SR)
    if k == len(CUES) - 1: x = full[max(0, len(full) - need):] if need <= len(full) else x      # let the last piece end by itself
    while len(x) < need:                                                    # loop with a long crossfade
        f = np.linspace(0, 1, q, dtype=np.float32)[:, None]; body = full[int(3 * SR):]
        x = np.concatenate([x[:-q], x[-q:] * np.sqrt(1 - f) + body[:q] * np.sqrt(f), body[q:]])
    x = x[:need].copy(); fi, fo = int(1.2 * SR), int(1.6 * SR); x[:fi] *= np.linspace(0, 1, fi)[:, None] ** .7; x[-fo:] *= np.linspace(1, 0, fo)[:, None]; i = int(a * SR); e = min(n, i + need); M[i:e] += x[:e - i] * vr * 10 ** (db / 20)
duck = 10 ** (6.5 * (1 - spk) / 20); M *= duck[:, None].astype(np.float32)
# ---- sounds made in code ----
tt = lambda d: np.arange(int(d * SR)) / SR; nz = lambda k: rng.standard_normal(k)
def env(x, a=.05, r=.3): x = x.copy(); a, r = int(a * SR), int(r * SR); x[:a] *= np.linspace(0, 1, a); x[-r:] *= np.linspace(1, 0, r); return x
def sub(d=1.6): t = tt(d); return np.sin(2 * np.pi * np.cumsum(38 + 60 * np.exp(-t * 9)) / SR) * np.exp(-t * 3)
def boom(): t = tt(3.4); return band(nz(len(t)), 25, 700) * np.exp(-t * 1.7) * 3 + band(nz(len(t)), 700, 5000) * np.exp(-t * 11) + 2 * np.sin(2 * np.pi * np.cumsum(32 + 50 * np.exp(-t * 6)) / SR) * np.exp(-t * 2)
def cannon(): t = tt(1.5); return band(nz(len(t)), 30, 900) * np.exp(-t * 4) * 3 + band(nz(len(t)), 800, 5000) * np.exp(-t * 22)
def chug(d=3.2, r0=2.2, r1=3.6):
    N = int(d * SR); o = np.zeros(N); t = 0.
    while t < d - .3: q = tt(.26); i = int(t * SR); o[i:i + len(q)] += (band(nz(len(q)), 180, 2200) * np.exp(-q * 15) * np.minimum(1, q * 90))[:N - i]; t += 1 / (r0 + (r1 - r0) * t / d)
    return env(o, .2, .6)
def whistle(d=1.2): t = tt(d); e = np.minimum(1, t * 12) * np.minimum(1, (d - t) * 5); w = 1 + .004 * np.sin(2 * np.pi * 5 * t); return (sum(a * np.sin(2 * np.pi * np.cumsum(f * w) / SR) for f, a in [(622, 1), (740, .8), (932, .6), (1244, .25)]) + band(nz(len(t)), 600, 5000) * .5) * e
def fire(d=3.): N = int(d * SR); o = band(nz(N), 60, 500) * .3; [o.__setitem__(slice(i, i + 200), o[i:i + 200] + nz(200) * np.exp(-np.arange(200) / 40) * rng.uniform(.5, 2)) for i in rng.integers(0, N - 300, int(d * 11))]; return env(o, .3, .6)
def clink(f=2600, d=.5): t = tt(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, a, k in [(1, 1, 9), (2.32, .6, 14), (3.9, .35, 22)]) + band(nz(len(t)), 2000, 9000) * np.exp(-t * 90)
def anvil(): return clink(1750, .8)
def run(f, per, d, g=lambda i: 1):
    o = np.zeros(int((d + 1) * SR)); t, i = 0., 0
    while t < d: x = f() * g(i); a = int(t * SR); o[a:a + len(x)] += x[:len(o) - a]; t += per; i += 1
    return o
def pick(): t = tt(.35); return clink(1250, .35) * .5 + band(nz(len(t)), 200, 3000) * np.exp(-t * 28)
def tick(): t = tt(.05); return band(nz(len(t)), 1500, 6000) * np.exp(-t * 140)
def drip(d, lo, hi, lfo): t = tt(d); return env(band(nz(len(t)), lo, hi) * (1 + .5 * np.sin(2 * np.pi * lfo * t + 1)), .4, .8)
def voices(d, k, f0=(140, 260), lo=300, hi=2600):                          # a far crowd: many short vowel-like bursts
    N = int(d * SR); o = np.zeros(N)
    for _ in range(int(d * k)): L = rng.uniform(.18, .5); t = tt(L); f = rng.uniform(*f0); g = np.sign(np.sin(2 * np.pi * f * (1 + .06 * np.sin(2 * np.pi * 4 * t)) * t)) * np.sin(np.pi * t / L) ** 1.2; i = rng.integers(0, max(1, N - len(t))); o[i:i + len(t)] += g * rng.uniform(.3, 1)
    return env(band(o, lo, hi), .2, .6)
def clap(d=2.6): N = int(d * SR); o = np.zeros(N); [o.__setitem__(slice(i, i + 900), o[i:i + 900] + nz(900) * np.exp(-np.arange(900) / 160) * rng.uniform(.3, 1)) for i in rng.integers(0, N - 1000, int(d * 55))]; return env(band(o, 700, 5000), .3, .8)
def laugh(f, k, d=1.3): # soft hums, not a real voice
    o = np.zeros(int(d * SR)); [o.__setitem__(slice(int(i * .17 * SR), int(i * .17 * SR) + int(.12 * SR)), np.sin(np.pi * tt(.12) / .12) * np.sign(np.sin(2 * np.pi * f * (1 - i * .03) * tt(.12)))) for i in range(k)]; return band(o, 300, 2200)
def birds(d=3.2): o = np.zeros(int(d * SR)); [(lambda i, L, f: o.__setitem__(slice(i, i + int(L * SR)), o[i:i + int(L * SR)] + np.sin(2 * np.pi * np.cumsum(f + 700 * np.sin(2 * np.pi * 17 * tt(L))) / SR) * np.sin(np.pi * tt(L) / L)))(rng.integers(0, len(o) - SR // 3), rng.uniform(.08, .22), rng.uniform(2600, 4200)) for _ in range(12)]; return o
def crick(d=4.): t = tt(d); return env(np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 27 * t) > .2) * (np.sin(2 * np.pi * 1.4 * t) > 0) * .5 + band(nz(len(t)), 100, 500) * .15, .5, .9)
def bell(f=520, d=2.6): t = tt(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, a, k in [(.5, .5, .9), (1, 1, 1.4), (1.19, .6, 1.8), (2, .5, 2.6), (2.74, .3, 4)])
def cow(): o = np.zeros(int(1.6 * SR)); [o.__setitem__(slice(int(a * SR), int(a * SR) + int(.5 * SR)), o[int(a * SR):int(a * SR) + int(.5 * SR)] + clink(880, .5)) for a in (0, .42, .95)]; return o
def tunnel(d=3.4): t = tt(d); return env(band(nz(len(t)), 40, 420) * (1 + .35 * np.sign(np.sin(2 * np.pi * 3.1 * t))), .25, .7)
def rail(d=3.): o = env(band(nz(int(d * SR)), 50, 350) * .5, .3, .7); [o.__setitem__(slice(int(a * SR), int(a * SR) + int(.1 * SR)), o[int(a * SR):int(a * SR) + int(.1 * SR)] + band(nz(int(.1 * SR)), 150, 1500) * np.exp(-tt(.1) * 45) * 1.5) for b in np.arange(.1, d - .4, .74) for a in (b, b + .14)]; return o
def step(): t = tt(.12); return band(nz(len(t)), 80, 900) * np.exp(-t * 40)
def scratch(d=1.5): t = tt(d); return env(band(nz(len(t)), 2500, 8000) * np.clip(np.sin(2 * np.pi * 6.3 * t) + .3, 0, 1), .05, .2)
def fuse(d=1.6): return env(band(nz(int(d * SR)), 2500, 9000) * (1 + .5 * nz(int(d * SR)) * .2), .1, .2)
def debris(): o = np.zeros(int(2 * SR)); [o.__setitem__(slice(i, i + 2400), o[i:i + 2400] + band(nz(2400), 100, 1800) * np.exp(-np.arange(2400) / 500) * rng.uniform(.3, 1)) for i in rng.integers(0, 2 * SR - 2500, 26)]; return o
def splash(): t = tt(.7); return band(nz(len(t)), 500, 5000) * np.exp(-t * 7) * np.minimum(1, t * 60)
def roll(d=1.9): t = tt(d); return env(band(nz(len(t)), 1800, 6000) * (.6 + .4 * np.sin(2 * np.pi * 7 * t)) * .6 + .25 * np.sin(2 * np.pi * 3100 * t) * (.5 + .5 * np.sin(2 * np.pi * 7 * t)), .1, .4)
MK = dict(boom=(boom, 1.5), cannon=(cannon, .9), chug=(chug, .75), train_whistle=(whistle, .55), fire=(fire, .4), birds=(birds, .3), bell=(bell, .45), cowbell=(cow, .35), night=(crick, .3), tunnel=(tunnel, .8), rail=(rail, .6), scratch=(scratch, .3), fuse=(fuse, .4), debris=(debris, .7), splash=(splash, .45), coin_roll=(roll, .3), picks=(lambda: run(pick, .62, 1.7, lambda i: rng.uniform(.5, 1)), .6), steps=(lambda: run(step, .4, 2.0), .5), river=(lambda: drip(3, 250, 1600, .5), .35), water=(lambda: drip(2.4, 400, 2600, 1.1), .3), spoon=(lambda: run(lambda: clink(3300, .25), .23, .7), .22), clock=(lambda: run(tick, .5, 2.6, lambda i: 1 if i % 2 else .6), .4), cheer=(lambda: clap() + .25 * voices(2.6, 26), .6), angry=(lambda: voices(4, 34, (110, 210)), .7), crowd=(lambda: voices(2.8, 22), .4), station=(lambda: voices(3, 12) + .3 * drip(3, 100, 700, .3), .35), giggle=(lambda: laugh(330, 6), .28), laugh=(lambda: laugh(150, 6), .35), gasp=(lambda: env(band(nz(int(.35 * SR)), 900, 4000), .2, .1), .25), sea=(lambda: drip(4, 120, 1500, .28), .5), rumble=(lambda: env(band(nz(int(3 * SR)), 25, 160), .3, 1.4), .8), train_pass=(lambda: env(chug(3.4, 5, 6.5) + band(nz(int(3.4 * SR)), 40, 500) * .6, .8, .5), .9), bell_ding=(lambda: bell(1046, 1.8), .45), wind=(lambda: drip(3.2, 150, 900, .35), .3))
FG = dict(coin=.42, coins=.5, whoosh=.45, whoosh_soft=.38, pop=.4, paper=.45, stamp=.8, impact=.85, riser=.5, heart=.55, tick_run=.35, ding=.45, thud=.6, chime_up=.4, chime_down=.4, cash=.5, sting=.7, slide=.35, type=.4, buzz_wrong=.5, knock=.6, door=.6, shop_bell=.5, boing=.35)
S = np.zeros((n + 6 * SR, 2), np.float32); LIB = {}; cnt = 0
def put(t, x, g, pan=0.):
    x = np.repeat(np.asarray(x, np.float32)[:, None], 2, 1) if np.ndim(x) == 1 else x; a = np.abs(x).max(1); x = x / rms(x[a > a.max() * .08]) * vr * .3 * g; i = int(max(0, t) * SR); x = x[:len(S) - i]; S[i:i + len(x)] += x * np.array([1 - max(0, pan), 1 + min(0, pan)], np.float32)
for q in I['fx']:
    t, k = q[0], q[1]; g = q[2] if len(q) > 2 and q[2] is not None else 1; d = q[3] if len(q) > 3 else None; pan = float(np.clip(rng.normal(0, .12), -.3, .3))
    if t > T - .5 or k == 'pause': continue
    cnt += 1
    if k == 'tick_run': put(t, run(tick, .075, d or 1.5, lambda i: .6 + .4 * (i % 4 == 0)), .35 * g); continue
    if k == 'anvil_run': t1 = np.ceil((t - .55) / 1.1) * 1.1 + .55; put(t1, run(anvil, 1.1, max(.1, (d or 2) - (t1 - t))), .38 * g, pan); continue
    if k in MK: f, b = MK[k]; put(t, f(), b * g, pan)
    else:
        if k == 'door': k = 'thud'
        if k not in LIB: LIB[k] = load(FX + k + '.wav')
        put(t - (.12 if k.startswith('whoosh') else 0), LIB[k][:int(4 * SR)], FG.get(k, .5) * g, pan)
    if k == 'impact': put(t, sub(), .5 * g)
# complete quiet before the blast
q0 = [x[0] for x in I['fx'] if x[1] == 'boom'][-1]; a, b = int((q0 - 1.25) * SR), int((q0 - .06) * SR); keep = S[a:b].copy(); M[a:b] *= .0; S[a:b] = keep * .8
S = S[:n]; q = int(1.2 * SR); D = V + M + S; D[-q:] *= np.linspace(1, 0, q, dtype=np.float32)[:, None]
raw = OUT + '.f32'; D.astype(np.float32).tofile(raw); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-af', 'loudnorm=I=-14.5:TP=-1.2:LRA=11:linear=true,aresample=48000,alimiter=limit=0.87:level=false', OUT], check=True); os.remove(raw)
db = lambda x: round(20 * np.log10(x), 1); sp = spk > .9
print('sounds', cnt, '| voice', db(vr), 'dB | music under voice', db(rms(M[sp]) / vr), '| music in pauses', db(rms(M[spk < .2]) / vr), '| sfx', db(rms(S[np.abs(S).max(1) > .003]) / vr), '| peak before limiter', round(float(np.abs(D).max()), 2))
first, tail = V[:int(604 * SR)], V[int(604.9 * SR):int(731.9 * SR)]; print('voice level first part / tail', db(rms(first[np.abs(first).max(1) > .02])), db(rms(tail[np.abs(tail).max(1) > .02])))
