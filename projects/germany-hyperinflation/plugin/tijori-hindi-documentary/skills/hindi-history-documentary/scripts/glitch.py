#!/usr/bin/env python3
"""glitch.py video.mp4 [offset_s] -> lists single-frame spikes (frame differs from both neighbours, neighbours alike)"""
import sys, subprocess, numpy as np
off = float(sys.argv[2]) if len(sys.argv) > 2 else 0
raw = subprocess.run([__import__('os').environ.get('FFMPEG','ffmpeg'), '-loglevel', 'error', '-i', sys.argv[1], '-vf', 'scale=160:90,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
d = np.frombuffer(raw, np.uint8).reshape(-1, 90, 160).astype(np.float32); out = []
for i in range(1, len(d) - 1):
    a = np.abs(d[i] - d[i - 1]).mean(); b = np.abs(d[i + 1] - d[i]).mean(); c = np.abs(d[i + 1] - d[i - 1]).mean()
    if a > 6 and b > 6 and c < 0.5 * min(a, b): out.append((i, round(i / 30 - off, 2), round(float(a), 1)))
print('frames', len(d), 'spikes', len(out)); print(out)
