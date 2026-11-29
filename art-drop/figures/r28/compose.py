import json, os, random, colorsys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
W=os.environ["W"]; P=W+"/proc"; O=W+"/deliver"; os.makedirs(O+"/layers",exist_ok=True)
base=np.load(P+"/base.npy"); bm=np.load(P+"/bm.npy"); g=json.load(open(P+"/geom.json")); segs=g["segs"]; Y0,Y1=g["Y"]
L={n:np.asarray(Image.open(f"{P}/layer-{n}.png")).copy() for n in ("hair-short","hair-long","hair-tied","outfit-a","outfit-b")}
if os.path.exists(f"{P}/layer-outfit-a2.png"): L["outfit-a"]=np.asarray(Image.open(f"{P}/layer-outfit-a2.png")).copy()
if os.path.exists(f"{P}/layer-outfit-b2.png"): L["outfit-b"]=np.asarray(Image.open(f"{P}/layer-outfit-b2.png")).copy()
# close every outfit layer: fill holes inside its silhouette with the nearest layer colour, per figure
def close_outfit(a):
    a=a.copy(); m=a[...,3]>0; filled=np.zeros_like(m)
    for x0,x1 in segs:
        xa,xb=max(0,x0-60),min(m.shape[1],x1+60); sub=m[Y0:Y1,xa:xb]
        sil=ndimage.binary_fill_holes(ndimage.binary_closing(sub,iterations=6))
        filled[Y0:Y1,xa:xb]|=sil
    holes=filled&~m
    if holes.any():
        _,(iy,ix)=ndimage.distance_transform_edt(~m,return_indices=True)
        a[holes,:3]=a[iy[holes],ix[holes],:3]; a[holes,3]=255
    return a,filled
# hair layers: keep only pieces joined to the head (Codex edits leave stray hair-coloured specks on the legs and tunic)
for n in list(L):
    if not n.startswith("hair"): continue
    a=L[n].copy(); m=a[...,3]>0; lab,_=ndimage.label(ndimage.binary_dilation(m,iterations=1))
    head=np.unique(lab[Y0:Y0+int((Y1-Y0)*0.3)][m[Y0:Y0+int((Y1-Y0)*0.3)]]); head=head[head>0]
    keep=np.isin(lab,head)&m; a[~keep]=0; L[n]=a
# hair layers: close gaps in the hair over the crown (Codex's highlight can match the bald scalp, so the diff missed it),
# taking the colours from Codex's own hair edit, aligned with the drift found in layers.py
_dr=json.load(open(P+"/drift.json"))
for n in list(L):
    if not n.startswith("hair"): continue
    e=np.asarray(Image.open(f"{W}/out/edit-{n}.png").convert("RGB")).astype(int)
    key=(e[...,0]>180)&(e[...,1]<110)&(e[...,2]>180)
    a=L[n].copy(); m=a[...,3]>0; H_=Y1-Y0
    for fi,(x0,x1) in enumerate(segs):
        dx,dy=_dr["edit-"+n][fi]["shift_px"]; xa,xb=max(0,x0-40),min(m.shape[1],x1+40)
        ec=np.roll(np.roll(e[Y0:Y1,xa:xb],dy,0),dx,1); kc=np.roll(np.roll(key[Y0:Y1,xa:xb],dy,0),dx,1)
        sub=m[Y0:Y1,xa:xb]; top=np.zeros_like(sub); top[:int(H_*0.085)]=True
        dark=(~kc)&(ec.max(-1)<70)
        fill=ndimage.binary_fill_holes(ndimage.binary_closing(sub|dark,iterations=3))&top&~sub&~kc&~dark&bm[Y0:Y1,xa:xb]
        aa=a[Y0:Y1,xa:xb]; aa[fill,:3]=ec[fill]; aa[fill,3]=255
    L[n]=a
# hair layers: drop pixels that are just the base redrawn with 0-2 px drift (ears, temples, hairline skin):
# the base, which gets the skin recolour, shows there instead
for n in list(L):
    if not n.startswith("hair"): continue
    a=L[n].copy(); m=a[...,3]>0; rgb=a[...,:3].astype(int); best=np.full(m.shape,10**6)
    for dy in range(-2,3):
        for dx in range(-2,3):
            sb=np.roll(np.roll(base,dy,0),dx,1); sm=np.roll(np.roll(bm,dy,0),dx,1)
            d=np.abs(rgb-sb).sum(-1); best=np.where(sm,np.minimum(best,d),best)
    same=m&bm&(best<45)
    # only drop pieces at the hair's edge that open onto the uncovered face/ear; matches enclosed by hair stay hair (no holes)
    lab_,_=ndimage.label(same); drop=np.zeros_like(same)
    for i_,sl_ in enumerate(ndimage.find_objects(lab_),1):
        if sl_ is None: continue
        c=lab_==i_; ring=ndimage.binary_dilation(c,iterations=2)&~c
        if ring.any() and (bm&~m)[ring].mean()>0.2: drop|=c
    a[drop]=0; L[n]=a
SIL={}
for n in list(L):
    if n.startswith("outfit"): L[n],SIL[n]=close_outfit(L[n])
LEGBAND=(0.45,0.95)
def legband():
    b=np.zeros(base.shape[:2],bool); h=Y1-Y0; b[Y0+int(h*LEGBAND[0]):Y0+int(h*LEGBAND[1])]=True; return b
f=base/255.0; mx=f.max(-1); mn=f.min(-1); V=mx; S=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
lum=base.mean(-1)
# (leg-band cleanup happens after the skin colour tree exists)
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
# grow the iris into its brown rim (left uncoloured otherwise): non-skin, non-white mid-tones touching the iris
for _ in range(2):
    eye|=ndimage.binary_dilation(eye|pupil,iterations=1)&bm&~skin&~white&~pupil&(lum>25)&(lum<170)&(S>0.2)
# lid and lash pixels dropped from the eye mask but skin-coloured: they follow the skin tone
skin|=bm&skinlike(base)&~eye&~pupil&~white
# plus every skin-hued base pixel (bright orange forehead highlights fall outside the colour tree)
_f=base/255.0; _mx=_f.max(-1); _mn=_f.min(-1); _S=np.where(_mx>0,(_mx-_mn)/np.maximum(_mx,1e-6),0); _rm=(_mx==_f[...,0])&(_mx>_mn)
_h=np.zeros(_mx.shape); _h[_rm]=(((_f[...,1]-_f[...,2])[_rm]/(_mx-_mn)[_rm])/6.0)%1.0
skinhued_base=bm&_rm&(((_h<0.11)&(_S>0.25)&(_S<0.85)&(_mx>0.45))|((_h>0.92)&(_S>0.4)&(_mx>0.3)))
skin|=skinhued_base&~eye&~pupil&~white
# hair layers, final face/hairline pass:
#  A) cover thin rims of bald scalp left between the hair and the head outline with Codex's own hair/outline pixels
#  B) where the hair edit repainted forehead skin or moved the brow next to the visible face, show the base instead
brow_base=bm&~skin&~eye&~pupil&~white&(lum<110)
for n in list(L):
    if not n.startswith("hair"): continue
    e=np.asarray(Image.open(f"{W}/out/edit-{n}.png").convert("RGB")).astype(int)
    key=(e[...,0]>180)&(e[...,1]<110)&(e[...,2]>180)
    a=L[n].copy(); m=a[...,3]>0; H_=Y1-Y0
    for fi,(x0,x1) in enumerate(segs):
        dx,dy=_dr["edit-"+n][fi]["shift_px"]; xa,xb=max(0,x0-40),min(m.shape[1],x1+40); sl=(slice(Y0,Y1),slice(xa,xb))
        ec=np.roll(np.roll(e[sl],dy,0),dx,1); kc=np.roll(np.roll(key[sl],dy,0),dx,1)
        mm=m[sl]; bms=bm[sl]; sks=skin[sl]; head=np.zeros_like(mm); head[:int(H_*0.2)]=True
        ef=ec/255.0; emx=ef.max(-1); emn=ef.min(-1); eS=np.where(emx>0,(emx-emn)/np.maximum(emx,1e-6),0)
        eskin=~((eS<0.25)|(emx<0.2))
        rim=ndimage.binary_dilation(mm,iterations=2)&~mm&bms&sks&~kc&~eskin&head
        aa=a[sl]; aa[rim,:3]=ec[rim]; aa[rim,3]=255; mm=mm|rim
        f_=aa[...,:3]/255.0; mx_=f_.max(-1); mn_=f_.min(-1); S_=np.where(mx_>0,(mx_-mn_)/np.maximum(mx_,1e-6),0)
        rmx=(mx_==f_[...,0])&(mx_>mn_); hu=np.zeros(mx_.shape); hu[rmx]=(((f_[...,1]-f_[...,2])[rmx]/(mx_-mn_)[rmx])/6.0)%1.0
        bad=mm&rmx&(hu<0.12)&(S_>0.28)&(mx_>0.35)&bms
        aa[bad]=0
    L[n]=a
HANDS={}
# outfit layers: where Codex repainted a hand (often darker, like a glove) over the base hand, let the base hand show
for n in list(L):
    if not n.startswith("outfit"): continue
    a=L[n].copy(); m=a[...,3]>0; f_=a[...,:3]/255.0; mx_=f_.max(-1); mn_=f_.min(-1); S_=np.where(mx_>0,(mx_-mn_)/np.maximum(mx_,1e-6),0)
    r_,g_,b_=f_[...,0],f_[...,1],f_[...,2]; rmax=(mx_==r_)&(mx_>mn_); hue=np.zeros(mx_.shape); hue[rmax]=(((g_-b_)[rmax]/(mx_-mn_)[rmax])/6.0)%1.0
    band=np.zeros_like(m); band[Y0+int((Y1-Y0)*0.38):Y0+int((Y1-Y0)*0.64)]=True
    hand=m&skin&band&rmax&((hue<0.09)|(hue>0.93))&(S_>0.3)&(mx_>0.1)
    a[hand]=0; L[n]=a; HANDS[n]=hand
for n in list(L):
    if not n.startswith("outfit"): continue
    a=L[n].copy(); m=a[...,3]>0; sk0=m&skinlike(a[...,:3].astype(int))&legband()
    # keep skin that reaches the layer's edge (hands); replace skin enclosed by cloth (show-through on the legs)
    lab,nn=ndimage.label(sk0); sk=np.zeros_like(sk0)
    for i,sl in enumerate(ndimage.find_objects(lab),1):
        if sl is None: continue
        comp=lab==i; ring=ndimage.binary_dilation(comp,iterations=2)&~comp
        if ring.any() and m[ring].mean()>0.97: sk|=comp
    if sk.any():
        good=m&~skinlike(a[...,:3].astype(int)); _,(iy,ix)=ndimage.distance_transform_edt(~good,return_indices=True)
        a[sk,:3]=a[iy[sk],ix[sk],:3]; L[n]=a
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
HAIR={"black":["#1c1a22","#2b2832","#3d3946","#57525f","#736d7a"],"brown":["#2e1a12","#4f2c1c","#74432a","#9a6040","#c08a60"],"auburn":["#3a1a14","#6a2a1c","#96402a","#b9603a","#d68a5a"],"blonde":["#5e4520","#93702f","#c49a45","#e0c06a","#f2dc9a"],"silver":["#3e4048","#6c707a","#9a9ea8","#c4c8d0","#e6e8ee"],"blue":["#1c2440","#2a3a6a","#3c5494","#5a76b8","#86a0d4"]}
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
OSK={}
def outfit_skin(name,m,sk):
    # skin drawn inside an outfit layer (hands, neck) takes the skin tone: skin-coloured pieces that join visible base skin,
    # saturated and bright like skin (not olive or brown cloth shadows), grown a few px into skin-hued shading (dark knuckles)
    if name not in OSK:
        raw=L[name][...,:3].astype(int); mm=L[name][...,3]>0; sk0=mm&skinlike(raw)
        f_=raw/255.0; mx_=f_.max(-1); mn_=f_.min(-1); S_=np.where(mx_>0,(mx_-mn_)/np.maximum(mx_,1e-6),0)
        hue=np.zeros(mx_.shape); r_,g_,b_=f_[...,0],f_[...,1],f_[...,2]
        rmax=(mx_==r_)&(mx_>mn_); hue[rmax]=(((g_-b_)[rmax]/(mx_-mn_)[rmax])/6.0)%1.0
        skinhue=mm&rmax&((hue<0.09)|(hue>0.95))&(S_>0.5)&(mx_>0.28)
        vis=bm&skin&~mm; vis[Y0+int((Y1-Y0)*0.8):]=False
        lab,_=ndimage.label(sk0); ids=np.unique(lab[ndimage.binary_dilation(vis,iterations=2)&sk0]); ids=ids[ids>0]
        sz=np.bincount(lab.ravel()); keep=[]
        for i_ in ids:
            c=lab==i_
            if sz[i_]>=25 and S_[c].mean()>0.55 and mx_[c].mean()>0.4: keep.append(i_)
        out=np.isin(lab,keep)
        for _ in range(3): out|=ndimage.binary_dilation(out,iterations=1)&skinhue
        out[Y0+int((Y1-Y0)*0.8):]=False
        OSK[name]=out
    return OSK[name]
HSK={}
def hair_skin(name,m,sk):
    # only small skin bits Codex redrew next to the face (ear, hairline) take the skin tone; the brown hair itself never does
    k=(name,int(sk.sum()))
    if k not in HSK:
        lab,_=ndimage.label(sk); sz=np.bincount(lab.ravel()); rgbb=L[name][...,:3].astype(int); keep=np.zeros_like(sk)
        for i in range(1,len(sz)):
            c=lab==i
            if sz[i]<400 and (bm&skin)[c].mean()>0.9 and np.abs(rgbb[c]-base[c]).sum(-1).mean()<90: keep|=c
        # bright skin Codex painted at the hairline/brow next to the visible face (it moved the brow): skin, not hair
        vis=bm&skin&~m; f_=rgbb/255.0; v_=f_.max(-1)
        hl=sk&(v_>0.82)&ndimage.binary_dilation(vis,iterations=8); hl[:Y0+int((Y1-Y0)*0.08)]=False
        for _ in range(3): hl|=ndimage.binary_dilation(hl,iterations=1)&sk&(v_>0.8)
        HSK[k]=keep
    return HSK[k]
def make(skinc,eyec,hair,hairc,outfit,cloth):
    img=base.copy()
    h,s,v=SKIN[skinc]; img=recol(img,skin,h,s,v)
    h,s,v=EYE[eyec]; img=recol(img,eye,h,None,v,sset=s)
    alpha=bm.copy()
    for name,kw in ((outfit,{"cloth":cloth}),(hair,{"hairc":hairc})):
        if not name: continue
        rgb,m=layer_col(name,**kw)
        sk=m&skinlike(rgb)
        if name.startswith("hair"): sk=sk&hair_skin(name,m,sk)
        if name.startswith("outfit"): sk=outfit_skin(name,m,sk)&m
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

# automated check: base skin pixels inside an outfit's filled silhouette that the outfit layer does not cover
fails={}
for n,sil in SIL.items():
    m=L[n][...,3]>0
    for i,(x0,x1) in enumerate(segs):
        xa,xb=max(0,x0-60),min(m.shape[1],x1+60); reg=np.zeros_like(m); reg[Y0:Y1,xa:xb]=True
        lay=L[n]; skl=m&skinlike(lay[...,:3].astype(int))&legband()
        lab2,_=ndimage.label(skl); encl=0
        for j,sl in enumerate(ndimage.find_objects(lab2),1):
            if sl is None: continue
            comp=lab2==j
            if not (comp&reg).any(): continue
            ring=ndimage.binary_dilation(comp,iterations=2)&~comp
            if ring.any() and m[ring].mean()>0.97: encl+=int(comp.sum())
        bad=int((reg&sil&skin&~m&~ndimage.binary_dilation(HANDS.get(n,np.zeros_like(m)),iterations=3)).sum())+encl; fails[f"{n} pose{i}"]=bad
json.dump(fails,open(O+"/08-showthrough-check.json","w"),indent=1)
print("showthrough fails:",sum(v>0 for v in fails.values()),"of",len(fails),"max px",max(fails.values()))

# check 2, on the final composite: inside the leg band every pixel the outfit covers must show the outfit's own colour
# (catches hair specks, base skin or anything else drawn over the trousers), for every outfit x hair x pose
lb=np.zeros_like(bm); lb[Y0+int((Y1-Y0)*0.66):Y0+int((Y1-Y0)*0.95)]=True
fails2={}
for o in ("outfit-a","outfit-b"):
    rgb,m=layer_col(o,cloth="as drawn")
    for hr in ("hair-short","hair-long","hair-tied",None):
        img,al=make("very dark","hazel-brown",hr,"brown",o,"as drawn")
        for i,(x0,x1) in enumerate(segs):
            reg=np.zeros_like(m); reg[:,max(0,x0-60):x1+60]=True; z=reg&lb&m
            fails2[f"{o} {hr} pose{i}"]=int((np.abs(img[z].astype(int)-rgb[z].astype(int)).sum(-1)>6).sum())
json.dump(fails2,open(O+"/08-legs-composite-check.json","w"),indent=1)
print("legs composite fails:",sum(v>0 for v in fails2.values()),"of",len(fails2),"max px",max(fails2.values()))

# check 3, on the final composite: skin must take the chosen tone everywhere. A visible pixel fails when it still has
# exactly the original Codex colour of the base or of a layer at that spot AND that colour is a skin colour.
# Hair is set to black and cloth to navy so their own browns are recoloured and cannot be confused with skin.
fails3={}
for sk in ("very dark","very light"):
    for o in ("outfit-a","outfit-b",None):
        for hr in ("hair-short","hair-long","hair-tied",None):
            img,al=make(sk,"blue",hr,"black",o,"navy")
            orig=[base]+[L[n][...,:3].astype(int) for n in (o,hr) if n]
            same_b=(img==base).all(-1)&bm; same_l=np.zeros_like(al)
            for src_ in orig[1:]: same_l|=(img==src_).all(-1)
            f_=img/255.0; mx_=f_.max(-1); mn_=f_.min(-1); S_=np.where(mx_>0,(mx_-mn_)/np.maximum(mx_,1e-6),0)
            r_,g_,b_=f_[...,0],f_[...,1],f_[...,2]; rmax=(mx_==r_)&(mx_>mn_); hue=np.zeros(mx_.shape); hue[rmax]=(((g_-b_)[rmax]/(mx_-mn_)[rmax])/6.0)%1.0
            skinhued=rmax&((hue<0.09)|(hue>0.93))&(S_>0.45)&(mx_>0.3)
            same=(same_b&~white&~eye&~pupil&(skinhued|skinhued_base))|(same_l&skinhued&~same_b)
            vv=img.max(-1)/255.0
            left=al&same&(skinlike(img)|skinhued)&(vv>=0.22)&~eye&~pupil
            for i,(x0,x1) in enumerate(segs):
                reg=np.zeros_like(al); reg[:,max(0,x0-60):x1+60]=True
                fails3[f"{sk} {o} {hr} pose{i}"]=int((left&reg).sum())
json.dump(fails3,open(O+"/08-skin-left-check.json","w"),indent=1)
print("base-skin-left fails:",sum(v>0 for v in fails3.values()),"of",len(fails3),"max px",max(fails3.values()))
np.save(O+"/../proc/check3-last.npy",left)

# frames for the combined 8-frame walk and the head crops
os.makedirs(O+"/frames",exist_ok=True)
for sk,hr,o in [("very light","hair-short","outfit-a"),("medium","hair-short","outfit-a"),("very dark","hair-short","outfit-a"),("very dark","hair-short","outfit-b"),("very light","hair-long","outfit-b"),("very dark","hair-long","outfit-a"),("very dark","hair-tied","outfit-a"),("very dark",None,"outfit-a")]:
    img,al=make(sk,"hazel-brown",hr,"brown",o,"as drawn")
    for i in range(6): frame(img,al,i).save(f"{O}/frames/{sk.replace(' ','-')}_{hr or 'bald'}_{o}_{i}.png")
print("frames saved")
