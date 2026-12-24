import cv2, sys
from PIL import Image, ImageFilter, ImageEnhance
src=sys.argv[1]; out=sys.argv[2]
im=cv2.imread(src)[0:476,:]          # drop the bottom strip that holds the colorist's mark (credited on screen instead)
im=cv2.fastNlMeansDenoisingColored(im,None,2,2,5,15)   # remove JPEG blocking before upscale
sr=cv2.dnn_superres.DnnSuperResImpl_create(); sr.readModel('sr/EDSR_x4.pb'); sr.setModel('edsr',4)
up=sr.upsample(im)
p=Image.fromarray(cv2.cvtColor(up,cv2.COLOR_BGR2RGB))
p=p.filter(ImageFilter.UnsharpMask(radius=2.2,percent=90,threshold=2))
p=ImageEnhance.Contrast(p).enhance(1.06); p=ImageEnhance.Color(p).enhance(0.92)
p.save(out,quality=95); print(p.size)
import numpy as np
a=np.asarray(Image.open(out)).astype(np.float32)
rng=np.random.default_rng(1); g=rng.normal(0,4.5,a.shape[:2])[...,None]
Image.fromarray(np.clip(a+g,0,255).astype(np.uint8)).save(out,quality=95)
