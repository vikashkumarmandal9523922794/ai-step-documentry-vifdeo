#!/usr/bin/env python3
"""Part mix: VO slice of vo_final.wav (untouched) + ducked music + SFX at ~30% of voice RMS.
Usage: mix.py cues.json out.wav   cues.json: {"vo": [vo_a, vo_b], "offset": s, "total": s, "music": path, "music_db": -21, "sfx": [[t, name, gain], ...]}"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt
SR = 48000
VO = '/home/user/ai-video-editor/projects/germany-hyperinflation/audio/vo_final.wav'
SFXD = '/home/user/ai-video-editor/projects/germany-hyperinflation/studio/public/sfx/'
rng = np.random.default_rng(3)
def load(p):
    x, sr = sf.read(p, always_2d=True)
    if sr != SR: x = resample_poly(x, SR, sr, axis=0)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    return x[:, :2]
def ma(x, w):
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[w:] - c[:-w]) / w; pad = len(x) - len(y); return np.pad(y, (pad // 2, pad - pad // 2), 'edge')
def rms(x): return np.sqrt(np.mean(x ** 2) + 1e-12)
def synth(name):
    if name == 'fire':
        n = SR * 4; x = np.zeros(n)
        for _ in range(140):
            i = rng.integers(0, n - 2000); L = rng.integers(80, 900); x[i:i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 5)) * rng.uniform(.3, 1)
        x += sosfilt(butter(2, 600 / (SR / 2), 'low', output='sos'), rng.standard_normal(n)) * 0.25
        return np.repeat(x[:, None], 2, 1)
    if name == 'scratch':
        n = int(SR * 0.45); t = np.arange(n) / SR
        f = 300 + 1800 * np.abs(np.sin(2 * np.pi * 3.3 * t)); ph = np.cumsum(f) / SR
        x = (np.sign(np.sin(2 * np.pi * ph)) * 0.3 + rng.standard_normal(n) * 0.5) * sosfilt(butter(2, [400 / (SR / 2), 5000 / (SR / 2)], 'band', output='sos'), np.ones(n))
        x = sosfilt(butter(2, [300 / (SR / 2), 6000 / (SR / 2)], 'band', output='sos'), x) * np.exp(-t * 3)
        return np.repeat(x[:, None], 2, 1)
    if name == 'press':
        n = int(SR * 0.35); t = np.arange(n) / SR
        x = np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18) + sosfilt(butter(2, 2500 / (SR / 2), 'low', output='sos'), rng.standard_normal(n)) * np.exp(-t * 40) * 0.6
        return np.repeat(x[:, None], 2, 1)
    return load(SFXD + name + '.wav')
def main():
    c = json.load(open(sys.argv[1])); n = int(c['total'] * SR)
    vo = load(VO)[int(c['vo'][0] * SR):int(c['vo'][1] * SR)]
    k = int(0.03 * SR); vo[:k] *= np.linspace(0, 1, k)[:, None]; vo[-k:] *= np.linspace(1, 0, k)[:, None]
    V = np.zeros((n, 2)); o = int(c['offset'] * SR); V[o:o + len(vo)] = vo[:n - o]
    act = V[np.abs(V).max(1) > 0.02]; vr = rms(act) if len(act) else 0.1
    # music, ducked by voice envelope
    M = load(c['music'])[:n]; M = np.pad(M, ((0, n - len(M)), (0, 0)))
    M *= 10 ** (c.get('music_db', -21) / 20) / rms(M) * vr * 1.0
    env = np.abs(V).max(1); w = int(0.25 * SR); env = ma(env, w)
    sp = np.clip(env / (vr * 0.5), 0, 1)
    sm = ma(sp, int(0.4 * SR))
    duck = 10 ** (-7 * sm / 20)  # -7 dB under speech, full in gaps / disclaimer
    M *= duck[:, None]
    S = np.zeros((n, 2))
    for t, name, g in c['sfx']:
        x = synth(name); x = x / (rms(x[np.abs(x).max(1) > 0.01]) if (np.abs(x).max(1) > 0.01).any() else 1) * vr * 0.30 * g
        i = int(t * SR)
        if i >= n: continue
        j = min(n, i + len(x)); S[i:j] += x[:j - i]
    out = V + M + S
    pk = np.abs(out).max()
    if pk > 0.98: out *= 0.98 / pk
    sf.write(sys.argv[2], out, SR, subtype='PCM_24'); print('mix ok', c['total'], 'voice rms', round(20 * np.log10(vr), 1))
main()
