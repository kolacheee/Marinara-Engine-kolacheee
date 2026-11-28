import json, os, random, colorsys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
W=os.path.expanduser("~/Downloads/figure-samples/r27"); P=W+"/proc"; O=W+"/deliver"; os.makedirs(O+"/layers",exist_ok=True)
base=np.load(P+"/base.npy"); bm=np.load(P+"/bm.npy"); g=json.load(open(P+"/geom.json")); segs=g["segs"]; Y0,Y1=g["Y"]
L={n:np.asarray(Image.open(f"{P}/layer-{n}.png")).copy() for n in ("hair-short","hair-long","hair-tied","outfit-a","outfit-b")}
f=base/255.0; mx=f.max(-1); mn=f.min(-1); V=mx; S=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
lum=base.mean(-1)
# eye mask: near eye whites in the face band of each figure
white=(lum>200)&(S<0.2)&bm
eye=np.zeros_like(bm)
for x0,x1 in segs:
    band=np.zeros_like(bm); band[Y0+int((Y1-Y0)*0.08):Y0+int((Y1-Y0)*0.22),x0:x1]=True
    near=ndimage.binary_dilation(white&band,iterations=6)
    eye|=near&band&bm&(lum>35)&(lum<150)&(S>0.3)
skin=bm&(base[...,0]>base[...,1])&(base[...,1]>=base[...,2])&(S>0.28)&(V>0.3)&~eye&~((base.max(-1)-base.min(-1))<25)
def recol(img,mask,h=None,smul=1.0,vmul=1.0,sset=None):
    out=img.copy(); ys,xs=np.where(mask)
    for y,x in zip(ys,xs):
        r,gg,b=img[y,x]/255.0; hh,ss,vv=colorsys.rgb_to_hsv(r,gg,b)
        if vv<0.22: continue           # keep outline and darkest marks
        if h is not None: hh=h
        ss=min(1,(sset if sset is not None else ss*smul)*(1 if sset is None else 1)); vv=min(1,vv*vmul)
        out[y,x]=[int(c*255) for c in colorsys.hsv_to_rgb(hh,ss,vv)]
    return out
SKIN={"very light":(None,0.55,1.12),"light":(None,0.78,1.05),"medium":(None,1.0,1.0),"tan":(None,1.0,0.84),"dark":(None,0.95,0.62),"very dark":(None,0.9,0.46)}
HAIR={"black":(0.07,0.30,0.38),"brown":(None,1.0,1.0),"auburn":(0.025,1.25,1.05),"blonde":(0.12,0.85,1.45),"silver":(0.6,0.06,1.55),"blue":(0.6,1.1,0.9)}
EYE={"brown":(None,1.0,1.0),"green":(0.32,1.0,1.0),"blue":(0.58,1.0,1.1),"grey":(0.6,0.12,1.15)}
CLOTH={"as drawn":0.0,"teal":0.45,"wine":0.9,"moss":0.25,"navy":0.6}
cache={}
def layer_col(name,hairc=None,cloth=None):
    k=(name,hairc,cloth)
    if k in cache: return cache[k]
    a=L[name]; m=a[...,3]>0; rgb=a[...,:3].astype(int)
    if hairc:
        h,s,v=HAIR[hairc]; rgb=recol(rgb,m,h,s,v)
    if cloth and CLOTH[cloth]:
        out=rgb.copy(); ys,xs=np.where(m)
        for y,x in zip(ys,xs):
            r,gg,b=rgb[y,x]/255.0; hh,ss,vv=colorsys.rgb_to_hsv(r,gg,b)
            if ss<0.25 or vv<0.22: continue
            out[y,x]=[int(c*255) for c in colorsys.hsv_to_rgb((hh+CLOTH[cloth])%1,ss,vv)]
        rgb=out
    cache[k]=(rgb,m); return cache[k]
def make(skinc,eyec,hair,hairc,outfit,cloth):
    img=base.copy()
    h,s,v=SKIN[skinc]; img=recol(img,skin,h,s,v)
    h,s,v=EYE[eyec]; img=recol(img,eye,h,s,v)
    alpha=bm.copy()
    for name,kw in ((outfit,{"cloth":cloth}),(hair,{"hairc":hairc})):
        if not name: continue
        rgb,m=layer_col(name,**kw); img[m]=rgb[m]; alpha|=m
    return img,alpha
def frame(img,alpha,i,H=236):
    x0,x1=segs[i]; xa=max(0,x0-60); al=alpha[Y0:Y1,xa:x1+60]
    lab,n=ndimage.label(al); keep=np.unique(lab[:, x0-xa:x1-xa][bm[Y0:Y1,x0:x1]]); keep=keep[keep>0]
    al=np.isin(lab,keep)
    c=np.dstack([img[Y0:Y1,xa:x1+60],al*255]).astype(np.uint8)
    im=Image.fromarray(c,"RGBA"); bb=im.getbbox(); im=im.crop(bb)
    sc=H/(Y1-Y0); im=im.resize((max(1,round(im.width*sc)),max(1,round(im.height*sc))),Image.BOX)
    o=np.asarray(im).copy(); o[...,3]=np.where(o[...,3]>=128,255,0); im=Image.fromarray(o,"RGBA")
    fr=Image.new("RGBA",(192,256),(0,0,0,0)); fr.alpha_composite(im,((192-im.width)//2,252-im.height)); return fr
def grey(fr): bg=Image.new("RGBA",fr.size,(74,70,66,255)); bg.alpha_composite(fr); return bg
# base first
img,al=make("medium","brown",None,None,None,None)
strip=Image.new("RGBA",(192*6,256)); [strip.paste(grey(frame(img,al,i)),(192*i,0)) for i in range(6)]; strip.save(O+"/01-base-body.png")
# layers per frame (raw extracted colours)
for n in L:
    a=L[n]; m=a[...,3]>0; st=Image.new("RGBA",(192*6,256))
    for i in range(6): st.alpha_composite(frame(a[...,:3].astype(int),m,i),(192*i,0))
    st.save(f"{O}/layers/{n}.png")
Image.fromarray((skin*255).astype(np.uint8)).save(O+"/layers/mask-skin.png"); Image.fromarray((eye*255).astype(np.uint8)).save(O+"/layers/mask-eyes.png")
# random NPCs
random.seed(27); combos=[]
for k in range(8):
    combos.append((random.choice(list(SKIN)),random.choice(list(EYE)),random.choice(["hair-short","hair-long","hair-tied",None]),random.choice(list(HAIR)),random.choice(["outfit-a","outfit-b"]),random.choice(list(CLOTH))))
grid=Image.new("RGBA",(192*4,(256+28)*2),(74,70,66,255)); d=ImageDraw.Draw(grid)
for k,c in enumerate(combos):
    img,al=make(*c); fr=frame(img,al,0); X=(k%4)*192; Yy=(k//4)*(256+28); grid.alpha_composite(fr,(X,Yy)); d.text((X+4,Yy+258),f"{c[0]}, {c[3] if c[2] else 'bald'} {(c[2] or '').replace('hair-','')}",fill=(255,255,255)); d.text((X+4,Yy+270),f"{c[1]} eyes, {c[4]} {c[5]}",fill=(230,230,230))
grid.save(O+"/02-random-npcs.png")
# creator strip: rows vary one option at a time
rows=[("skin",[("medium","brown","hair-short","brown","outfit-a","as drawn") if False else (s,"brown","hair-short","brown","outfit-a","as drawn") for s in SKIN]),
      ("hair",[("medium","brown",h,"brown","outfit-a","as drawn") for h in ["hair-short","hair-long","hair-tied",None]]),
      ("hair colour",[("medium","brown","hair-long",c,"outfit-a","as drawn") for c in HAIR]),
      ("eyes",[("medium",e,"hair-short","brown","outfit-a","as drawn") for e in EYE]),
      ("outfit",[("medium","brown","hair-short","brown",o,cl) for o in ("outfit-a","outfit-b") for cl in ("as drawn","teal","wine")])]
cw=6; cr=Image.new("RGBA",(140+192*cw,(256+16)*len(rows)),(74,70,66,255)); d=ImageDraw.Draw(cr)
for r,(lab,cs) in enumerate(rows):
    d.text((8,r*(256+16)+120),lab,fill=(255,255,255))
    for k,c in enumerate(cs[:cw]):
        img,al=make(*c); cr.alpha_composite(frame(img,al,0),(140+k*192,r*(256+16)))
cr.save(O+"/03-creator-strip.png")
# walk gif + 6-frame sheet for two combos
for k,c in enumerate([combos[0],combos[3]]):
    img,al=make(*c); fr=[grey(frame(img,al,i)) for i in range(6)]
    sh=Image.new("RGBA",(192*6,256)); [sh.paste(f_,(192*i,0)) for i,f_ in enumerate(fr)]; sh.save(f"{O}/04-combo{k+1}-all-frames.png")
    w=[f_.convert("RGB") for f_ in fr[2:6]]; w[0].save(f"{O}/05-combo{k+1}-walk.gif",save_all=True,append_images=w[1:],duration=160,loop=0)
json.dump({"skin_pixels":int(skin.sum()),"eye_pixels":int(eye.sum()),"combos":combos},open(O+"/compose.json","w"),indent=1)
print("ok",int(skin.sum()),int(eye.sum()))
