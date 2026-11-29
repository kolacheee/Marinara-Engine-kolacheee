import sys, os, numpy as np
from PIL import Image, ImageDraw
B=os.path.expanduser("~/Downloads/figure-samples/"+sys.argv[1]); O=B+"/deliver"; os.makedirs(O,exist_ok=True)
def fr(k,key,i): return Image.open(f"{B}/w{k}/deliver/frames/{key}_{i}.png")
def grey(f): bg=Image.new("RGBA",f.size,(74,70,66,255)); bg.alpha_composite(f); return bg.convert("RGB")
def walk(key): return [fr(1,key,i) for i in range(2,6)]+[fr(2,key,i) for i in range(2,6)]
for key,name in [("very-light_hair-short_outfit-a","very-light"),("very-dark_hair-short_outfit-a","very-dark"),("very-dark_hair-short_outfit-b","very-dark-coat"),("very-light_hair-long_outfit-b","very-light-coat")]:
    w=[grey(f) for f in walk(key)]
    w[0].save(f"{O}/06-walk8-{name}.gif",save_all=True,append_images=w[1:],duration=130,loop=0)
    w2=[f.resize((384,512),Image.NEAREST) for f in w]; w2[0].save(f"{O}/06-walk8-{name}-2x.gif",save_all=True,append_images=w2[1:],duration=130,loop=0)
    s=Image.new("RGB",(192*8,256)); [s.paste(f,(192*i,0)) for i,f in enumerate(w)]; s.save(f"{O}/06-walk8-{name}-sheet.png")
# 6x heads, very dark skin, every pose (standing front, standing side, 8 walk frames), each hair
rows=[]
for hr in ("hair-short","hair-long","hair-tied","bald"):
    key=f"very-dark_{hr}_outfit-a"; fs=[fr(1,key,0),fr(1,key,1)]+walk(key); crops=[]
    for f in fs:
        a=np.asarray(f)[...,3]>0; ys=np.where(a.any(1))[0]; y0=ys.min()
        crops.append(grey(f).crop((96-34,max(0,y0-4),96+34,max(0,y0-4)+64)).resize((68*6,64*6),Image.NEAREST))
    rows.append(crops)
cw,ch=68*6,64*6; sheet=Image.new("RGB",(cw*10+9*6,ch*4+3*6),(30,30,30))
for r,cr in enumerate(rows):
    for c,im in enumerate(cr): sheet.paste(im,(c*(cw+6),r*(ch+6)))
sheet.save(f"{O}/07-heads-very-dark-6x.png"); print("combined",B)
