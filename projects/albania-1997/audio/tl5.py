import json, os
D=os.path.dirname(os.path.abspath(__file__))
PM=json.load(open(D+'/v5/pause_map_fast.json'))
W=json.load(open(D+'/v5/wt/trimmed.json'))['segments']
def O(T):
    f=T/1.06; return f+sum(a for t,a in PM if t<f)
