import json
D=json.load(open('/home/user/ai-video-editor/projects/albania-1997/edl.json'))
VB=[b for b in D['blocks'] if b['kind']=='vo']; TR=[b for b in D['blocks'] if b['kind']=='trailer']
def E(s):
    for b in VB:
        if s<b['a']: return b['out']
        if s<=b['b']+1e-6: return b['out']+s-b['a']
    b=VB[-1]; return b['out']+s-b['a']
TITLE_AT=D['title_at']; NEWL={b['name']:b for b in D['blocks'] if b['kind']=='new'}
