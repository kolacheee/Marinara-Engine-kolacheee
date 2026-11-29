# 6x head sheets per skin tone, every pose (front, side, 8 walk frames), every hair; rows = hair
import os, sys, numpy as np
from PIL import Image
B=os.path.expanduser("~/Downloads/figure-samples/"+sys.argv[1]); SK=sys.argv[2:] or ["very dark","very light"]
crops={}
for k in (1,2):
    W=f"{B}/w{k}"; os.environ["W"]=W; os.chdir(W)
    src=open("compose.py").read(); g={}; exec(src.split("# base first")[0],g)
    for sk in SK:
        for hr in ("hair-short","hair-long","hair-tied",None):
            img,al=g["make"](sk,"hazel-brown",hr,"brown","outfit-a","as drawn")
            poses=[0,1,2,3,4,5] if k==1 else [2,3,4,5]
            for i in poses: crops[(sk,hr,k,i)]=g["frame"](img,al,i)
def grey(f): bg=Image.new("RGBA",f.size,(74,70,66,255)); bg.alpha_composite(f); return bg.convert("RGB")
O=B+"/deliver"
for sk in SK:
    cw,ch=68*6,64*6; sheet=Image.new("RGB",(cw*10+9*6,ch*4+3*6),(30,30,30))
    for r,hr in enumerate(("hair-short","hair-long","hair-tied",None)):
        fs=[crops[(sk,hr,1,0)],crops[(sk,hr,1,1)]]+[crops[(sk,hr,1,i)] for i in range(2,6)]+[crops[(sk,hr,2,i)] for i in range(2,6)]
        for c,f in enumerate(fs):
            a=np.asarray(f)[...,3]>0; y0=np.where(a.any(1))[0].min()
            sheet.paste(grey(f).crop((96-34,max(0,y0-4),96+34,max(0,y0-4)+64)).resize((cw,ch),Image.NEAREST),(c*(cw+6),r*(ch+6)))
    sheet.save(f"{O}/07-heads-{sk.replace(' ','-')}-6x.png"); print("saved",sk)
