# v2: full VO edit. disclaimer gap -> trailer (own VO snippets) -> NEW bridge line -> title -> full VO with
# long silences tightened (cap MAXG), dramatic pauses inserted, NEW Ilir open-loop line after source 119.8.
# Words of the original VO are never changed. Outputs audio/vo_edit.wav and edl.json.
import numpy as np, soundfile as sf, json, subprocess, re
x, sr = sf.read('audio/vo_final.wav'); assert sr == 48000
def load(p): y, r = sf.read(p); assert r == sr; return y
NEW = {'bridge': load('audio/new_bridge.wav'), 'ilir': load('audio/new_ilir.wav')}
env = np.sqrt(np.convolve(x**2, np.ones(480)/480, 'same'))
def quiet(t, w=0.3):
    a, b = int((t-w)*sr), int((t+w)*sr); i = a + int(np.argmin(env[a:b])); return i/sr
log = subprocess.run(['ffmpeg', '-i', 'audio/vo_final.wav', '-af', 'silencedetect=n=-35dB:d=0.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
S = [float(v) for v in re.findall(r'silence_start: ([\d.]+)', log)]; En = [float(v) for v in re.findall(r'silence_end: ([\d.]+)', log)]
SIL = list(zip(S, En))
DISC = 4.0
TRAILER = [(201.30, 205.30), (362.75, 367.70), (374.15, 381.06), (451.60, 456.72)]
GAP_T = [1.3, 1.3, 1.6, 1.2]
BRIDGE_GAP = 0.9; TITLE = 3.2
PAUSES = {35.60: 2.5, 49.82: 2.0, 101.12: 3.0, 205.14: 2.0, 242.80: 2.0, 329.50: 3.0, 344.40: 4.0, 362.50: 3.0,
          381.06: 5.0, 403.50: 2.5, 432.94: 2.5, 501.62: 2.0, 546.42: 2.5}
INSERT = {119.80: ('ilir', 0.5, 1.0)}   # source time -> (new line, silence before, silence after)
MAXG = 0.34                              # longest silence kept inside running narration
blocks = []; t = DISC
for (a, b), g in zip(TRAILER, GAP_T):
    a, b = (a if a == 451.60 else quiet(a)), quiet(b); blocks.append({'kind': 'trailer', 'out': round(t, 3), 'a': round(a, 3), 'b': round(b, 3)}); t += b - a + g
blocks.append({'kind': 'new', 'name': 'bridge', 'out': round(t, 3), 'a': 0, 'b': round(len(NEW['bridge'])/sr, 3)}); t += len(NEW['bridge'])/sr + BRIDGE_GAP
title_at = t; t += TITLE
marks = sorted([(quiet(p), ('pause', PAUSES[p])) for p in PAUSES] + [(quiet(p), ('insert', INSERT[p])) for p in INSERT])
# cut points: marks + middles of long silences
cuts = []
for s0, e0 in SIL:
    if e0 - s0 > MAXG and not any(s0 - 0.4 < m < e0 + 0.4 for m, _ in marks) and s0 > 0.2:
        keep = MAXG / 2; cuts.append((s0 + keep, e0 - keep))      # remove the middle
pieces = []; cur = 0.0
events = sorted([(c[0], 'cut', c) for c in cuts] + [(m, 'mark', k) for m, k in marks])
for pos, kind, k in events:
    if kind == 'cut':
        pieces.append((cur, k[0], None)); cur = k[1]
    else:
        pieces.append((cur, pos, k)); cur = pos
pieces.append((cur, len(x)/sr, None))
for a, b, k in pieces:
    blocks.append({'kind': 'vo', 'out': round(t, 3), 'a': round(a, 3), 'b': round(b, 3)}); t += b - a
    if k and k[0] == 'pause': blocks[-1]['gap_after'] = k[1]; t += k[1]
    if k and k[0] == 'insert':
        name, pre, post = k[1]; t += pre
        blocks.append({'kind': 'new', 'name': name, 'out': round(t, 3), 'a': 0, 'b': round(len(NEW[name])/sr, 3)}); t += len(NEW[name])/sr + post
total = t + 2.0
y = np.zeros(int(total*sr) + sr)
for bl in blocks:
    src = NEW[bl['name']] if bl['kind'] == 'new' else x
    a, b, o = int(bl['a']*sr), int(bl['b']*sr), int(bl['out']*sr); seg = src[a:b].copy()
    f = int(0.010*sr); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    y[o:o+len(seg)] += seg
y = y[:int(total*sr)]
sf.write('audio/vo_edit.wav', y, sr, subtype='PCM_24')
json.dump({'disc': DISC, 'title_at': round(title_at, 3), 'total': round(total, 3), 'blocks': blocks}, open('edl.json', 'w'), indent=1)
vo = [b for b in blocks if b['kind'] == 'vo']
print('total', round(total, 2), 'cuts', len(cuts), 'removed', round(sum(c[1]-c[0] for c in cuts), 2), 'title_at', round(title_at, 2))
