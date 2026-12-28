#!/usr/bin/env python3
"""Mouth shapes from the letter timings (words_*.json, old voice clock) -> engine3d/web/lips.json at 60 Hz: open, width.
Also writes words.json on the film clock. Usage: lips.py"""
import json, wave, numpy as np, os
H = os.path.dirname(os.path.abspath(__file__)); K = 1 / 1.00980392
W = json.load(open(H + '/words_a.json'))
for w in W: w['s'] *= K; w['e'] *= K; w['c'] = [[c, t * K] for c, t in w['c']]
if os.path.exists(H + '/words_b.json'):
    B = json.load(open(H + '/words_b.json')); i0 = W[-1]['i'] + 1
    for w in B: w['i'] += i0
    W += B
wav = wave.open(H + '/../audio/full/voice.wav' if os.path.exists(H + '/../audio/full/voice.wav') else H + '/../audio/full/vo103.wav')
sr = wav.getframerate(); x = np.frombuffer(wav.readframes(wav.getnframes()), np.int16).reshape(-1, wav.getnchannels()).mean(1) / 32768
n = int(len(x) / sr * 60); hop = sr // 60; env = np.array([np.sqrt(np.mean(x[max(0, i * hop - hop):i * hop + hop] ** 2)) for i in range(n)]); ref = np.percentile(env[env > .01], 75)
OP = {'आ': (.95, 1), 'ा': (.95, 1), 'ऐ': (.7, 1.08), 'ै': (.7, 1.08), 'ए': (.52, 1.12), 'े': (.52, 1.12), 'इ': (.3, 1.18), 'ि': (.3, 1.18), 'ई': (.28, 1.22), 'ी': (.28, 1.22), 'ओ': (.6, .68), 'ो': (.6, .68), 'औ': (.72, .74), 'ौ': (.72, .74), 'उ': (.3, .58), 'ु': (.3, .58), 'ऊ': (.3, .54), 'ू': (.3, .54), 'अ': (.6, 1), 'ृ': (.3, .95)}
SHUT = set('पफबभम'); LIPT = {'व': (.14, .8), 'फ़': (.1, 1)}; MARK = set('ािीुूृेैोौ्ंँ़ः')
k = []  # (t, open, width)
for w in W:
    c = w['c']; e = w['e'] + .04
    k.append((w['s'] - .06, None, 1)) if (not k or w['s'] - k[-1][0] > .25) else None
    for j, (ch, t) in enumerate(c):
        nx = c[j + 1][0] if j + 1 < len(c) else ''; t1 = c[j + 1][1] if j + 1 < len(c) else e
        if ch in OP: k.append((t, *OP[ch]))
        elif ch in ('्', '़', 'ं', 'ँ'): continue
        else:
            if ch in SHUT: k.append((t - .015, 0, .96)); k.append((t + .035, 0, .96))
            elif ch in LIPT: k.append((t, *LIPT[ch]))
            else: k.append((t, .24, 1))
            if nx not in MARK or nx in ('ं', 'ँ'):  # inherent 'a', silent at the end of a word
                if j + 1 < len(c): k.append((t + max(.04, (t1 - t) * .55), .5, 1))
    if w is W[-1] or W[W.index(w) + 1]['s'] - w['e'] > .16: k.append((w['e'] + .05, 0, 1))
k = [(t, 0 if o is None else o, q) for t, o, q in k]; k.sort(); T = np.array([q[0] for q in k]); T = np.maximum.accumulate(T + np.arange(len(T)) * 1e-6); tt = np.arange(n) / 60 + .03   # lips lead the sound a little
o = np.interp(tt, T, [q[1] for q in k]); wd = np.interp(tt, T, [q[2] for q in k])
g = np.exp(-np.arange(-4, 5) ** 2 / 3.2); g /= g.sum(); a = np.clip(env / ref, 0, 1.25); a = np.convolve(a, np.ones(5) / 5, 'same'); o = np.convolve(o * np.clip(a * 1.25, 0, 1.1), g, 'same'); wd = np.convolve(wd, g, 'same')
json.dump({'hz': 60, 'o': [round(float(v), 2) for v in o], 'w': [round(float(v), 2) for v in wd]}, open(H + '/../engine3d/web/lips.json', 'w'))
json.dump(W, open(H + '/words.json', 'w'), ensure_ascii=False); print(n, 'open mean', o.mean().round(2), 'max', o.max().round(2), 'silent frames', (o < .05).mean().round(2))
