import cv2,numpy as np,sys
d=sys.argv[1]; a=cv2.imread(d+'/b.png').astype(np.float32); X,Y=560,776.25
# lower checkbox <- clean upper one
x0,x1,y0,y1=int(X+185/3),int(X+443/3),int(Y+100/3),int(Y+350/3); dx,dy=-5,104
p=a[y0:y1,x0:x1].copy(); h,w=p.shape[:2]; m=np.zeros((h,w),np.float32); m[5:-4,4:-3]=1; m=cv2.GaussianBlur(m,(0,0),1.8)[...,None]
orig=a.copy(); t=a[y0+dy:y1+dy,x0+dx:x1+dx]
def light(q): v=q.reshape(-1,3); s_=v.sum(1); red=v[:,2]/(v[:,1]+1); ok=(s_>np.percentile(s_,45))&(red<1.3); return np.median(v[ok],0)
print(light(t),light(p)); 
q=a[905:926,684:707]; red=((q[...,2]/(q[...,1]+1))>1.22).astype(np.uint8); q[:]=cv2.inpaint(q.astype(np.uint8),cv2.dilate(red,np.ones((3,3),np.uint8)),4,cv2.INPAINT_TELEA)
U=np.clip(a,0,255).astype(np.uint8); mm=np.zeros((h,w),np.uint8); mm[2:-2,2:-2]=255; a[:]=cv2.seamlessClone(p.astype(np.uint8),U,mm,(x0+dx+w//2,y0+dy+h//2),cv2.NORMAL_CLONE)
def unred(R,ink):
  g=R[...,1]; red=((R[...,2]/(g+1))>1.75).astype(np.uint8); M=cv2.dilate(red,np.ones((5,5),np.uint8))
  bg=cv2.inpaint(np.clip(R,0,255).astype(np.uint8),cv2.dilate(red,np.ones((9,9),np.uint8)),5,cv2.INPAINT_TELEA).astype(np.float32); bg=cv2.GaussianBlur(bg,(0,0),3)
  k=np.clip((bg[...,1]-g)/(bg[...,1]-22),0,1)*M; k=k[...,None]; M=M[...,None]
  R[:]=np.where(M>0,(bg*(1-k)+ink*k) if ink is not None else bg,R)
unred(a[895:995,706:925],np.array([10.,9,12])); 
# strip: wipe old words
s0,s1,xa,xb=373,425,1660,1985
top=cv2.GaussianBlur(a[371:375],(41,1),0).mean(0); bot=cv2.GaussianBlur(a[423:427],(41,1),0).mean(0)
for y in range(s0,s1):
  q=(y-s0)/(s1-s0); a[y,xa:xb]=(top*(1-q)+bot*q)[xa:xb]+np.random.default_rng(y).normal(0,1.2,(xb-xa,1))
cv2.imwrite(d+'/fixed.png',np.clip(a,0,255).astype(np.uint8))
