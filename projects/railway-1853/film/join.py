#!/usr/bin/env python3
"""Join the uploaded voice (1.03x, cut after 'चला जाता है।') and the generated ending into audio/full/voice.wav. Writes words_b.json on the film clock."""
import wave, json, os, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../audio/full/'
def rd(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).mean(1) / 32768; return w.getframerate(), x
sr, a = rd(A + 'vo103.wav'); s2, b = rd(A + 'tail103.wav'); assert sr == s2, (sr, s2)
K = 1 / 1.00980392; Wa = json.load(open(H + '/words_a.json')); end = Wa[-1]['e'] * K
# same words exist in both files: 'वो टिकट ... गर्मी' -> match level and tone there
ov = a[int((end + .5) * sr):]; bv = b[:len(ov)]
def act(x): f = sr // 50; e = np.array([np.sqrt(np.mean(x[i:i + f] ** 2)) for i in range(0, len(x) - f, f)]); return np.sqrt(np.mean(e[e > e.max() * .15] ** 2))
whole = act(a[:int(end * sr)]); print('levels: first part', whole, 'overlap', act(ov), 'tail', act(b)); 
def bands(x):
    X = np.abs(np.fft.rfft(x)) ** 2; f = np.fft.rfftfreq(len(x), 1 / sr); return np.array([10 * np.log10(X[(f >= l) & (f < h)].mean() + 1e-12) for l, h in [(80, 160), (160, 320), (320, 640), (640, 1250), (1250, 2500), (2500, 5000), (5000, 10000), (10000, 16000)]])
A0, B0 = bands(a[int((end - 130) * sr):int(end * sr)]), bands(b); d = A0 - B0; print('tone difference dB per band', (d - d.mean()).round(1))
f = np.fft.rfftfreq(len(b), 1 / sr); c = np.sqrt([80 * 160, 160 * 320, 320 * 640, 640 * 1250, 1250 * 2500, 2500 * 5000, 5000 * 10000, 10000 * 16000]); eq = np.interp(np.log(f + 1), np.log(c), np.clip(d - d.mean(), -4, 4)); b = np.fft.irfft(np.fft.rfft(b) * 10 ** (eq / 20), len(b)); b *= whole / act(b)
import subprocess
raw = b.astype(np.float32).tobytes(); b = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'acompressor=threshold=-14dB:ratio=3:attack=4:release=90,alimiter=limit=0.89:attack=3:release=60:level=0:latency=1', '-f', 'f32le', '-'], input=raw, stdout=-1).stdout, np.float32).astype(float); b = b * min(whole / act(b), .95 / np.abs(b).max())
cut = int((end + .22) * sr); gap = int(.42 * sr); fd = int(.12 * sr); first = a[:cut].copy(); first[-fd:] *= np.linspace(1, 0, fd); lead = int(.02 * sr); b[:lead] *= np.linspace(0, 1, lead)
v = np.concatenate([first, np.zeros(gap), b, np.zeros(int(6.5 * sr))]); print('peak', np.abs(v).max()); v = np.clip(v, -.98, .98)
w = wave.open(A + 'voice.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((v * 32767).astype(np.int16).tobytes()); w.close()
T0 = (cut + gap) / sr; B = json.load(open(H + '/words_tail.json'))
for q in B: q['s'] = q['s'] / 1.03 + T0; q['e'] = q['e'] / 1.03 + T0; q['c'] = [[k, t / 1.03 + T0] for k, t in q['c']]
json.dump(B, open(H + '/words_b.json', 'w'), ensure_ascii=False); print('tail starts', T0, 'speech ends', B[-1]['e'], 'file', len(v) / sr)
