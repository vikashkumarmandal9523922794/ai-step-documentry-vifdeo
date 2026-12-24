#!/usr/bin/env python3
"""Glitch-proof render of a 2D composition.
clean_render.py <bundle> <comp> <total_frames> <frames_dir> <out.mp4> [concurrency]
1) renders a JPEG sequence (resumable), 2) scans every frame for the Chrome 'tiled capture' bug and single-frame spikes,
3) re-renders bad frames as stills until clean (max 6 passes), 4) encodes H.264 30 fps."""
import sys, os, re, subprocess, numpy as np
from PIL import Image
bundle, comp, total, D, out = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4], sys.argv[5]
conc = sys.argv[6] if len(sys.argv) > 6 else '3'
os.makedirs(D, exist_ok=True)
FF = os.environ.get('FFMPEG', 'ffmpeg')
RC = ([f'--browser-executable={os.environ["CHROME"]}'] if os.environ.get('CHROME') else []) + ['--log=error', '--gl=swangle']
def path(i): return os.path.join(D, f'f{i:05d}.jpg')

def have():
    s = set()
    for n in os.listdir(D):
        m = re.fullmatch(r'f(\d+)\.jpg', n)
        if m and os.path.getsize(os.path.join(D, n)) > 2000: s.add(int(m.group(1)))
    return s

# 1) sequence render: `conc` separate browsers, each with ONE tab (multi-tab capture in one browser
#    sometimes grabs another tab's frame -> stale frames / vanishing stamps). Each worker renders its own ranges.
import concurrent.futures as cf
def work(rng, k):
    a, b = rng; t = f'{D}_tmp{k}'; os.makedirs(t, exist_ok=True)
    for n in os.listdir(t): os.remove(os.path.join(t, n))
    r = subprocess.run(['npx', 'remotion', 'render', bundle, comp, t, '--sequence', '--image-format=jpeg', '--jpeg-quality=95', f'--frames={a}-{b}', '--concurrency=1', *RC], capture_output=True, text=True)
    for n in os.listdir(t):
        m = re.fullmatch(r'element-0*(\d+)\.jpeg', n)
        if m: os.replace(os.path.join(t, n), path(int(m.group(1))))
    return a, b, r.returncode, (r.stderr or '')[-200:].strip()
for rnd in range(3):
    H = have(); miss = [i for i in range(total) if i not in H]
    if not miss: break
    rngs = []; a = miss[0]; prev = a
    for i in miss[1:] + [None]:
        if i is None or i != prev + 1 or prev - a >= 299: rngs.append((a, prev)); a = i
        if i is not None: prev = i
    with cf.ThreadPoolExecutor(int(conc)) as ex:
        futs = []
        for j, rg in enumerate(rngs): futs.append(ex.submit(work, rg, j % 64))
        for fu in cf.as_completed(futs): print('chunk', *fu.result(), flush=True)

def small(i):
    return np.asarray(Image.open(path(i)).convert('L').resize((160, 90)), np.float32)
def tiled(x):
    # the Chrome bug repeats a ~792x384 px tile: frame matches itself shifted by ~66 px (of 160) and ~32 px (of 90)
    h = min(np.abs(x[:, k:] - x[:, :-k]).mean() for k in (64, 65, 66, 67, 68)); h0 = np.abs(x[:, 30:] - x[:, :-30]).mean() + 1e-3
    v = min(np.abs(x[k:] - x[:-k]).mean() for k in (31, 32, 33)); v0 = np.abs(x[16:] - x[:-16]).mean() + 1e-3
    return bool(h < 0.5 * h0 and v < 0.4 * v0)
def scan(cands=None):
    idx = range(total) if cands is None else sorted(set(j for i in cands for j in (i - 1, i, i + 1) if 0 <= j < total))
    S = {i: small(i) for i in idx}
    def g(i): return S[i] if i in S else small(i)
    bad = set()
    for i in idx:
        x = g(i)
        if tiled(x): bad.add(i); continue
        if 0 < i < total - 1:
            p, n = g(i - 1), g(i + 1)
            a = np.abs(x - p).mean(); b = np.abs(n - x).mean(); c = np.abs(n - p).mean()
            if a > 6 and b > 6 and c < 0.5 * min(a, b) and not tiled(p) and a > 14: bad.add(i)
    return sorted(bad)

bad = scan(); print('first scan bad frames:', bad, flush=True)
for p in range(6):
    if not bad: break
    for i in bad:
        subprocess.run(['npx', 'remotion', 'still', bundle, comp, path(i), f'--frame={i}', '--image-format=jpeg', '--jpeg-quality=95', *RC], capture_output=True)
    bad = [i for i in scan(bad) if i in set(bad) or True]
    print('pass', p + 1, 'still bad:', bad, flush=True)

lst = D + '_list.txt'
subprocess.run([FF, '-loglevel', 'error', '-y', '-framerate', '30', '-i', os.path.join(D, 'f%05d.jpg'), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', out], check=True)
print('encoded', out, 'remaining flagged:', bad)
