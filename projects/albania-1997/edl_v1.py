# Builds the edited voice track: disclaimer gap + trailer (snippets of our own VO) + full VO with inserted pauses.
# Words are never changed; only silence is inserted between sentences. Outputs audio/vo_edit.wav and edl.json.
import numpy as np, soundfile as sf, json
x, sr = sf.read('audio/vo_final.wav'); assert sr == 48000
env = np.sqrt(np.convolve(x**2, np.ones(480)/480, 'same'))
def quiet(t, w=0.3):  # snap to quietest 10 ms point near t
    a, b = int((t-w)*sr), int((t+w)*sr); i = a + int(np.argmin(env[a:b])); return i/sr
DISC = 4.0
TRAILER = [(201.30, 205.30), (362.75, 367.70), (374.15, 381.06), (451.60, 456.72)]
GAP_T = [1.3, 1.3, 1.6, 1.4]       # silence after each trailer line (sting / hit)
TITLE = 3.2                         # title card after the trailer
PAUSES = {35.60: 2.5, 49.82: 2.0, 101.12: 3.0, 205.14: 2.0, 242.80: 2.0, 329.50: 3.0, 344.40: 4.0, 362.50: 3.0,
          381.06: 5.0, 403.50: 2.5, 432.94: 2.5, 501.62: 2.0, 546.42: 2.5}
blocks = []; out = []; t = DISC
for (a, b), g in zip(TRAILER, GAP_T):
    a, b = (a if a == 451.60 else quiet(a)), quiet(b); blocks.append({'kind': 'trailer', 'out': round(t, 3), 'a': round(a, 3), 'b': round(b, 3)}); t += b - a + g
t += TITLE
cuts = [0.0] + [quiet(p) for p in sorted(PAUSES)] + [len(x)/sr]
gaps = [PAUSES[p] for p in sorted(PAUSES)] + [0]
for i in range(len(cuts)-1):
    a, b = cuts[i], cuts[i+1]; blocks.append({'kind': 'vo', 'out': round(t, 3), 'a': round(a, 3), 'b': round(b, 3), 'gap_after': gaps[i]}); t += b - a + gaps[i]
total = t + 2.0
y = np.zeros(int(total*sr))
for bl in blocks:
    a, b, o = int(bl['a']*sr), int(bl['b']*sr), int(bl['out']*sr); seg = x[a:b].copy()
    f = int(0.012*sr); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    y[o:o+len(seg)] += seg
sf.write('audio/vo_edit.wav', y, sr, subtype='PCM_24')
json.dump({'disc': DISC, 'title_at': round(blocks[3]['out'] + blocks[3]['b'] - blocks[3]['a'] + GAP_T[3], 3), 'total': round(total, 3), 'blocks': blocks}, open('edl.json', 'w'), indent=1)
print('total', round(total, 2)); [print(b) for b in blocks]
