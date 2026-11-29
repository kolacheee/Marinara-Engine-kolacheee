import json, os, random, colorsys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
W=os.path.expanduser("~/Downloads/figure-samples/r27e"); P=W+"/proc"; O=W+"/deliver"; os.makedirs(O+"/layers",exist_ok=True)
base=np.load(P+"/base.npy"); bm=np.load(P+"/bm.npy"); g=json.load(open(P+"/geom.json")); segs=g["segs"]; Y0,Y1=g["Y"]
L={n:np.asarray(Image.open(f"{P}/layer-{n}.png")).copy() for n in ("hair-short","hair-long","hair-tied","outfit-a","outfit-b")}
if os.path.exists(f"{P}/layer-outfit-a2.png"): L["outfit-a"]=np.asarray(Image.open(f"{P}/layer-outfit-a2.png")).copy()
if os.path.exists(f"{P}/layer-outfit-b2.png"): L["outfit-b"]=np.asarray(Image.open(f"{P}/layer-outfit-b2.png")).copy()
f=base/255.0; mx=f.max(-1); mn=f.min(-1); V=mx; S=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
lum=base.mean(-1)
# eye mask: per eye, the box around its white; iris = coloured mid-tone pixels in that box (not white, not the darkest pupil core)
white=(lum>195)&(S<0.25)&bm
eye=np.zeros_like(bm); pupil=np.zeros_like(bm)
for x0,x1 in segs:
    band=np.zeros_like(bm); band[Y0+int((Y1-Y0)*0.06):Y0+int((Y1-Y0)*0.24),x0:x1]=True
    lab,n=ndimage.label(white&band)
    for sl in ndimage.find_objects(lab):
        if sl is None: continue
        hh=sl[0].stop-sl[0].start; ww=sl[1].stop-sl[1].start
        if hh*ww<6: continue
        y0,y1=sl[0].start,sl[0].stop; xa,xb=max(0,sl[1].start-ww),sl[1].stop+ww
        box=np.zeros_like(bm); box[y0:y1,xa:xb]=True
        cand=box&bm&~white&(lum>25)&(lum<118)&(S>0.2)
        if cand.sum()==0: continue
        core=cand&(lum<=np.percentile(lum[cand],22))
        eye|=cand&~core; pupil|=core
# skin mask: every pixel whose colour is close to a confident skin colour (catches hands and shaded limbs on every pose)
conf=bm&(base[...,0]>base[...,1])&(base[...,1]>=base[...,2])&(S>0.28)&(V>0.3)&~eye&~pupil
cols=np.unique((base[conf]//6),axis=0)
from scipy.spatial import cKDTree
tree=cKDTree(cols*6+3); dist,_=tree.query(base[bm].reshape(-1,3),k=1)
skin=np.zeros_like(bm); skin[bm]=dist<14
skin&=~eye&~pupil&~white
def skinlike(rgb):
    d,_=tree.query(rgb.reshape(-1,3),k=1); return (d<14).reshape(rgb.shape[:-1])
eye&=~(tree.query(base.reshape(-1,3),k=1)[0].reshape(base.shape[:2])<5)
def recol(img,mask,h=None,smul=1.0,vmul=1.0,sset=None):
    out=img.copy(); ys,xs=np.where(mask)
    for y,x in zip(ys,xs):
        r,gg,b=img[y,x]/255.0; hh,ss,vv=colorsys.rgb_to_hsv(r,gg,b)
        if vv<0.22: continue           # keep outline and darkest marks
        if h is not None: hh=h
        ss=min(0.8,(sset if sset is not None else ss*smul)); vv=min(0.9,vv*vmul)
        out[y,x]=[int(c*255) for c in colorsys.hsv_to_rgb(hh,ss,vv)]
    return out
SKIN={"very light":(None,0.55,1.12),"light":(None,0.78,1.05),"medium":(None,1.0,1.0),"tan":(None,1.0,0.84),"dark":(None,0.95,0.62),"very dark":(None,0.9,0.46)}
HAIR={"black":["#1c1a22","#2b2832","#3d3946","#57525f","#736d7a"],"brown":None,"auburn":["#3a1a14","#6a2a1c","#96402a","#b9603a","#d68a5a"],"blonde":["#5e4520","#93702f","#c49a45","#e0c06a","#f2dc9a"],"silver":["#3e4048","#6c707a","#9a9ea8","#c4c8d0","#e6e8ee"],"blue":["#1c2440","#2a3a6a","#3c5494","#5a76b8","#86a0d4"]}
def hexs(r): return np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in r],float)
def hair_ramp(rgb,m,ramp):
    out=rgb.copy(); l=rgb.mean(-1); v=l[m]; lo,hi=np.percentile(v,2),np.percentile(v,98); R=hexs(ramp)
    t=np.clip((l-lo)/max(1,hi-lo),0,1)*(len(R)-1); i=np.floor(t).astype(int).clip(0,len(R)-2); f=(t-i)[...,None]
    col=R[i]*(1-f)+R[i+1]*f; out[m]=col[m].round().astype(int); return out
EYE={"hazel-brown":(0.07,0.6,1.0),"green":(0.32,0.55,1.05),"blue":(0.58,0.6,1.15),"grey":(0.6,0.1,1.15)}
CLOTH={"as drawn":None,"teal":(0.48,0.42),"wine":(0.97,0.5),"moss":(0.21,0.38),"navy":(0.61,0.45)}
cache={}
def layer_col(name,hairc=None,cloth=None):
    k=(name,hairc,cloth)
    if k in cache: return cache[k]
    a=L[name]; m=a[...,3]>0; rgb=a[...,:3].astype(int)
    if hairc and HAIR[hairc]:
        rgb=hair_ramp(rgb,m,HAIR[hairc])
    if cloth and CLOTH[cloth] is not None:
        out=rgb.copy(); ys,xs=np.where(m)
        for y,x in zip(ys,xs):
            r,gg,b=rgb[y,x]/255.0; hh,ss,vv=colorsys.rgb_to_hsv(r,gg,b)
            if ss<0.25 or vv<0.22: continue
            th,ts=CLOTH[cloth]; out[y,x]=[int(c*255) for c in colorsys.hsv_to_rgb(th,min(ss,ts),min(vv,0.72))]
        rgb=out
    cache[k]=(rgb,m); return cache[k]
def make(skinc,eyec,hair,hairc,outfit,cloth):
    img=base.copy()
    h,s,v=SKIN[skinc]; img=recol(img,skin,h,s,v)
    h,s,v=EYE[eyec]; img=recol(img,eye,h,None,v,sset=s)
    alpha=bm.copy()
    for name,kw in ((outfit,{"cloth":cloth}),(hair,{"hairc":hairc})):
        if not name: continue
        rgb,m=layer_col(name,**kw)
        sk=m&skinlike(rgb)
        if sk.any():
            h,s_,v=SKIN[skinc]; rgb=rgb.copy(); rgb=recol(rgb,sk,h,s_,v)
        img[m]=rgb[m]; alpha|=m
    return img,alpha
def frame(img,alpha,i,H=236):
    x0,x1=segs[i]; xa=max(0,x0-60); al=alpha[Y0:Y1,xa:x1+60]
    lab,n=ndimage.label(al); keep=np.unique(lab[:, x0-xa:x1-xa][bm[Y0:Y1,x0:x1]]); keep=keep[keep>0]
    al=np.isin(lab,keep)
    c=np.dstack([img[Y0:Y1,xa:x1+60],al*255]).astype(np.uint8)
    im=Image.fromarray(c,"RGBA"); bb=im.getbbox(); im=im.crop(bb)
    sc=H/(Y1-Y0); im=im.resize((max(1,round(im.width*sc)),max(1,round(im.height*sc))),Image.BOX)
    o=np.asarray(im).copy(); o[...,3]=np.where(o[...,3]>=128,255,0); im=Image.fromarray(o,"RGBA")
    hm=np.asarray(im)[...,3]>0; top=np.where(hm.any(1))[0]; hy=top.min()+int((top.max()-top.min())*0.2)
    hx=np.where(hm[top.min():hy].any(0))[0]; cx=int((hx.min()+hx.max())/2)
    fr=Image.new("RGBA",(192,256),(0,0,0,0)); fr.alpha_composite(im,(96-cx,252-im.height)); return fr
def grey(fr): bg=Image.new("RGBA",fr.size,(74,70,66,255)); bg.alpha_composite(fr); return bg
# base first
img,al=make("medium","hazel-brown",None,None,None,None)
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
rows=[("skin",[("medium","hazel-brown","hair-short","brown","outfit-a","as drawn") if False else (s,"hazel-brown","hair-short","brown","outfit-a","as drawn") for s in SKIN]),
      ("hair",[("medium","hazel-brown",h,"brown","outfit-a","as drawn") for h in ["hair-short","hair-long","hair-tied",None]]),
      ("hair colour",[("medium","hazel-brown","hair-long",c,"outfit-a","as drawn") for c in HAIR]),
      ("eyes",[("medium",e,"hair-short","brown","outfit-a","as drawn") for e in EYE]),
      ("outfit",[("medium","hazel-brown","hair-short","brown",o,cl) for o in ("outfit-a","outfit-b") for cl in ("as drawn","teal","wine")])]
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

for sk in ("very light","medium","very dark"):
    img,al=make(sk,"hazel-brown","hair-short","brown","outfit-a","as drawn"); fr=[grey(frame(img,al,i)) for i in range(2,6)]
    w=[f_.convert("RGB") for f_ in fr]; w[0].save(f"{O}/06-walk-{sk.replace(' ','-')}.gif",save_all=True,append_images=w[1:],duration=160,loop=0)
    w2=[f_.resize((384,512),Image.NEAREST) for f_ in w]; w2[0].save(f"{O}/06-walk-{sk.replace(' ','-')}-2x.gif",save_all=True,append_images=w2[1:],duration=160,loop=0)
crops=[]
for ec in EYE:
    img,al=make("medium",ec,None,None,None,None); x0,x1=segs[0]; h=Y1-Y0
    c=img[Y0+int(h*0.06):Y0+int(h*0.24),x0:x1].astype(np.uint8); im=Image.fromarray(c)
    sc=236/h; im=im.resize((max(1,round(im.width*sc)),max(1,round(im.height*sc))),Image.BOX); crops.append((ec,im.resize((im.width*6,im.height*6),Image.NEAREST)))
Wd=sum(c.width for _,c in crops)+10*len(crops); Hd=max(c.height for _,c in crops)+24
ce=Image.new("RGB",(Wd,Hd),(74,70,66)); dd=ImageDraw.Draw(ce); x=0
for ec,c in crops: ce.paste(c,(x,0)); dd.text((x+4,c.height+4),ec,fill=(255,255,255)); x+=c.width+10
ce.save(O+"/07-eyes-6x.png")
