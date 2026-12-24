# stale.py frames_dir total : flag frames that differ from both neighbours while the neighbours agree (stale/foreign captures)
import sys, numpy as np
from PIL import Image
D, total = sys.argv[1], int(sys.argv[2])
def s(i): return np.asarray(Image.open(f'{D}/f{i:05d}.jpg').convert('L').resize((192, 108)), np.float32)
prev2, prev = s(0), s(1); bad = []
for i in range(2, total):
    cur = s(i)
    a = np.abs(prev - prev2).mean(); b = np.abs(prev - cur).mean(); c = np.abs(prev2 - cur).mean()
    if a > 1.2 and b > 1.2 and c < 0.5 * min(a, b): bad.append(i - 1)
    prev2, prev = prev, cur
print('stale', bad)
