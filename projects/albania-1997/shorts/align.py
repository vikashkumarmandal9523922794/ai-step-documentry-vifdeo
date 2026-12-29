"""Script words timed by whisper words: align the two at character level.  align.py whisper.json plan.json out.json
plan.json: each short has "parts" [[a,z],...] and "text" [script sentence per part, ...]."""
import json, sys, re, difflib, unicodedata
J, P = json.load(open(sys.argv[1])), json.load(open(sys.argv[2]))
WW = [(w['start'], w['end'], w['word'].strip()) for s in J['segments'] for w in s.get('words', [])]
norm = lambda t: re.sub(r'[^\w]', '', unicodedata.normalize('NFC', t)).replace('़', '')
out = []
for k, q in P.items():
    for (a, z), text in zip(q['parts'], q['text']):
        ws = [w for w in WW if w[0] >= a - .3 and w[1] <= z + .3]
        hs, ht = '', []
        for s, e, t in ws:
            t = norm(t)
            for i, c in enumerate(t): hs += c; ht.append(s + (e - s) * i / max(1, len(t)))
        for line in [l for l in re.split(r'(?<=[।?!…])\s+', text) if l.strip()]:
            words = line.split(); ss, starts = '', []
            for w in words: starts.append(len(ss)); ss += norm(w)
            out.append({'k': k, 'words': words, 'starts': starts, 'ss': ss})
        # map: one matcher for the whole part
        allss = ''.join(o['ss'] for o in out if o.get('a') is None and o['k'] == k)
        m = difflib.SequenceMatcher(None, allss, hs, autojunk=False); mp = {}
        for b in m.get_matching_blocks():
            for i in range(b.size): mp[b.a + i] = ht[b.b + i]
        off = 0; idx = sorted(mp)
        def t_at(i):
            if i in mp: return mp[i]
            lo = max([j for j in idx if j < i], default=None); hi = min([j for j in idx if j > i], default=None)
            if lo is None: return mp[hi] if hi is not None else a
            if hi is None: return mp[lo]
            return mp[lo] + (mp[hi] - mp[lo]) * (i - lo) / (hi - lo)
        for o in [o for o in out if o.get('a') is None and o['k'] == k]:
            o['w'] = [round(max(a, min(z, t_at(off + s))), 3) for s in o['starts']]; off += len(o['ss']); o['a'] = a
for o in out:
    o['s'] = o['w'][0]; o['t'] = ' '.join(o['words'])
L = [o for o in out]
for i, o in enumerate(L):
    nxt = L[i + 1]['s'] if i + 1 < len(L) and L[i + 1]['k'] == o['k'] else o['w'][-1] + .9
    o['e'] = round(min(nxt - .05, o['w'][-1] + .9), 3)
json.dump([{'s': o['s'], 'e': o['e'], 't': o['t'], 'w': o['w']} for o in L], open(sys.argv[3], 'w'), ensure_ascii=False)
for o in L: print(o['k'], o['s'], o['e'], o['t'][:60])
