"""Coastlines (Natural Earth, public domain, via the world-atlas npm package) cut to three map windows -> engine3d/web/land.js. No political borders."""
import json, sys, os
D = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__))
def polys(f):
    T = json.load(open(f'{D}/{f}')); sx, sy = T['transform']['scale']; tx, ty = T['transform']['translate']; A = []
    for a in T['arcs']:
        x = y = 0; q = []
        for dx, dy in a: x += dx; y += dy; q.append((x * sx + tx, y * sy + ty))
        A.append(q)
    out = []
    for g in T['objects']['land']['geometries']:
        for P in (g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]):
            r = []
            for i in P[0]: q = A[i] if i >= 0 else A[~i][::-1]; r += q if not r else q[1:]
            out.append(r)
    return out
def clip(P, b):
    for ax, v, s in ((0, b[0], 1), (0, b[1], -1), (1, b[2], 1), (1, b[3], -1)):
        o = []
        for i in range(len(P)):
            p, q = P[i - 1], P[i]; ip, iq = (p[ax] - v) * s >= 0, (q[ax] - v) * s >= 0
            if ip != iq: k = (v - p[ax]) / (q[ax] - p[ax]); o.append((p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k))
            if iq: o.append(q)
        P = o
        if not P: break
    return P
def thin(P, e):
    o = [P[0]]
    for p in P[1:]:
        if abs(p[0] - o[-1][0]) + abs(p[1] - o[-1][1]) > e: o.append(p)
    return o
out = {}
for k, f, b, e, n in (('W', 'land-50m.json', (-52, 118, -44, 64), .35, 2), ('I', 'land-50m.json', (52, 108, 1, 40), .08, 2), ('G', 'land-10m.json', (72.2, 74.9, 18.0, 19.75), .002, 4)):
    L = []
    for p in polys(f):
        c = clip(p, b)
        if len(c) > 2:
            c = thin(c, e)
            if len(c) > 3: L.append([[round(x, n), round(y, n)] for x, y in c])
    out[k] = L; print(k, len(L), sum(map(len, L)))
open(H + '/../engine3d/web/land.js', 'w').write('// coastlines, Natural Earth (public domain)\nexport const LAND = ' + json.dumps(out, separators=(',', ':')) + ';\n')
