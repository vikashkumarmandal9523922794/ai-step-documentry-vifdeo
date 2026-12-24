import numpy as np, subprocess, json
sr=44100
x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i','trimmed.wav','-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2)
w=441; n=len(x)//w
db=20*np.log10(np.sqrt((x[:n*w].mean(1).reshape(n,w)**2).mean(1))+1e-9); q=db<-50
RUNS=[]; i=0
while i<n:
    if q[i]:
        j=i
        while j<n and q[j]: j+=1
        if j-i>=12: RUNS.append((i/100,j/100))
        i=j
    else: i+=1
def gap_after(t, lo=-0.35, hi=0.9):
    c=[r for r in RUNS if t+lo<=r[0]<=t+hi]
    return min(c,key=lambda r:abs(r[0]-t)) if c else None
def gap_before(t):
    c=[r for r in RUNS if t-1.2<=r[1]<=t+0.1]
    return max(c,key=lambda r:r[1]) if c else None
P=[(2.96,1.3,'trailer 1'),(7.18,1.3,'trailer 2'),(13.08,1.6,'trailer 3 boat'),(17.96,1.2,'trailer 4'),
   (29.66,3.0,'bridge -> title'),(63.00,2.5,'darwaza nahi khula'),(76.78,2.0,'girne wali thi'),
   (125.68,3.0,'kabhi aaya hi nahi'),(143.28,0.5,'before ilir line'),(150.94,1.0,'after ilir line'),
   (234.00,2.0,'50% har mahine'),(268.9,2.0,'ansuna kar diya gaya'),(349.00,3.0,'gayab ho chuka tha'),
   (363.32,4.0,'bagawat'),(379.98,3.0,'bandooken lekar'),(397.80,5.0,'kinare nahi pahunche'),
   (418.46,2.5,'investment samjha tha'),(445.82,2.5,'jaan de di'),(513.56,2.0,'khel nahi'),(556.58,2.5,'zakhm')]
ins=[]
for p in P:
    if p[0]=='pre': g=gap_before(p[1]+0.05); P_,lab=p[2],p[3]
    elif p[0]=='before': g=gap_before(p[1]); P_,lab=p[2],p[3]
    else: g=gap_after(p[0]); P_,lab=p[1],p[2]
    if g is None: print('NO GAP',lab); continue
    a,b=g; add=max(0,P_-(b-a)); ins.append(((a+b)/2,add)); print(f'{lab:24s} gap {a:.2f}-{b:.2f} ({b-a:.2f}s) +{add:.2f}')
ins.sort(); out=[]; pos=0; tot=0
for t,add in ins:
    k=int(t*sr); out+= [x[pos:k], np.zeros((int(add*sr),2),np.float32)]; pos=k; tot+=add
out.append(x[pos:]); y=np.concatenate(out)
json.dump([[round(t,3),round(a,3)] for t,a in ins],open('pause_map.json','w'))
print(f'added {tot:.1f}s -> {len(y)/sr:.1f}s')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-c:a','pcm_f32le','paused.wav'],input=y.tobytes(),check=True)
