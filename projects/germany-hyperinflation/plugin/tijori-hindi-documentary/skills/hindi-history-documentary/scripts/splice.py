#!/usr/bin/env python3
"""splice.py base.mp4 total_frames out.mp4 a-b:file.mp4 ...  -> replaces frame ranges [a,b] of base with the given renders"""
import sys, subprocess
base, total, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
reps = sorted([(int(x.split(':')[0].split('-')[0]), int(x.split(':')[0].split('-')[1]), x.split(':', 1)[1]) for x in sys.argv[4:]])
inputs = ['-i', base]; parts = []; fc = []; cur = 0
for k, (a, b, f) in enumerate(reps, 1):
    inputs += ['-i', f]
    if a > cur: fc.append(f'[0:v]trim=start_frame={cur}:end_frame={a},setpts=PTS-STARTPTS[s{k}]'); parts.append(f'[s{k}]')
    fc.append(f'[{k}:v]setpts=PTS-STARTPTS[r{k}]'); parts.append(f'[r{k}]'); cur = b + 1
if cur < total: fc.append(f'[0:v]trim=start_frame={cur}:end_frame={total},setpts=PTS-STARTPTS[se]'); parts.append('[se]')
fc.append(''.join(parts) + f'concat=n={len(parts)}:v=1[v]')
subprocess.run([__import__('os').environ.get('FFMPEG','ffmpeg'), '-loglevel', 'error', '-y', *inputs, '-filter_complex', ';'.join(fc), '-map', '[v]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '30', out], check=True)
print('spliced', out)
