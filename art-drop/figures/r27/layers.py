import json, os, sys, colorsys, random
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
W=os.path.expanduser("~/Downloads/figure-samples/r27e"); O=W+"/proc"; os.makedirs(O,exist_ok=True)
def load(n):
    a=np.asarray(Image.open(f"{W}/out/{n}.png").convert("RGB")).astype(int)
    key=(a[...,0]>180)&(a[...,1]<110)&(a[...,2]>180)
    near=np.asarray(Image.fromarray((key*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(9)))>0
    spill=near&~key&(a[...,0]-a[...,1]>60)&(a[...,2]-a[...,1]>60)
    return a, ~(key|spill)
base,bm=load("base")
if base.shape!=load("edit-hair-short")[0].shape: print("size mismatch")
# figure columns in base
cols=bm.any(0); segs=[];inside=False
for i,c in enumerate(cols):
    if c and not inside: s=i; inside=True
    if not c and inside:
        if i-s>20: segs.append((s,i))
        inside=False
if inside and len(cols)-s>20: segs.append((s,len(cols)))
rows=np.where(bm.any(1))[0]; Y0,Y1=rows.min(),rows.max()+1
report={"figures":len(segs),"segments":segs}
EDITS=["edit-hair-short","edit-hair-long","edit-hair-tied","edit-outfit-a","edit-outfit-a2","edit-outfit-b","edit-outfit-b2"]
layers={}
for e in EDITS:
    if not os.path.exists(f"{W}/out/{e}.png"): continue
    ea,em=load(e)
    if ea.shape!=base.shape:
        ea=np.asarray(Image.fromarray(ea.astype(np.uint8)).resize(base.shape[1::-1],Image.NEAREST)).astype(int); em=np.asarray(Image.fromarray((em*255).astype(np.uint8)).resize(base.shape[1::-1],Image.NEAREST))>0
    figrep=[]; L=np.zeros(base.shape[:2]+(4,),np.uint8)
    for (x0,x1) in segs:
        xa,xb=max(0,x0-40),min(base.shape[1],x1+40)
        bc,bmc=base[Y0:Y1,xa:xb],bm[Y0:Y1,xa:xb]
        best=None
        for dy in range(-10,11,1):
            for dx in range(-10,11,1):
                ec=np.roll(np.roll(ea[Y0:Y1,xa:xb],dy,0),dx,1); emc=np.roll(np.roll(em[Y0:Y1,xa:xb],dy,0),dx,1)
                # compare only the lower legs/feet region (rarely covered by hair) for hair edits, face region for outfit edits
                h=bc.shape[0]
                reg=np.zeros_like(bmc); 
                if "hair" in e: reg[int(h*0.55):]=True
                else: reg[:int(h*0.18)]=True
                m=bmc&emc&reg
                if m.sum()<50: continue
                d=np.abs(bc[m]-ec[m]).max(-1).mean()
                if best is None or d<best[0]: best=(d,dy,dx)
        d,dy,dx=best
        ec=np.roll(np.roll(ea[Y0:Y1,xa:xb],dy,0),dx,1); emc=np.roll(np.roll(em[Y0:Y1,xa:xb],dy,0),dx,1)
        diff=(np.abs(bc-ec).max(-1)>48)
        lay=emc&(diff|~bmc)
        lay=ndimage.binary_opening(lay,iterations=1)
        lay=ndimage.binary_fill_holes(ndimage.binary_closing(lay,iterations=(10 if "outfit" in e else 5)))&emc
        h=bc.shape[0]; face=np.zeros_like(bmc); face[int(h*0.05):int(h*0.30)]=True
        body_changed=(diff&bmc&emc)
        legs=np.zeros_like(bmc); legs[int(h*0.6):]=True
        rep={"shift_px":[int(dx),int(dy)],"mean_diff_in_check_region":round(float(d),1)}
        if "hair" in e: rep["changed_pct_legs"]=round(100*float((body_changed&legs).sum())/max(1,(bmc&legs).sum()),1)
        else: rep["changed_pct_face_band"]=round(100*float((body_changed&face).sum())/max(1,(bmc&face).sum()),1)
        figrep.append(rep)
        sub=L[Y0:Y1,xa:xb]; sub[lay,:3]=ec[lay]; sub[lay,3]=255
    layers[e]=L; report[e]=figrep
    Image.fromarray(L,"RGBA").save(f"{O}/layer-{e.replace('edit-','')}.png")
json.dump(report,open(O+"/drift.json","w"),indent=1); print(json.dumps(report,indent=1))
np.save(O+"/base.npy",base); np.save(O+"/bm.npy",bm)
json.dump({"segs":segs,"Y":[int(Y0),int(Y1)]},open(O+"/geom.json","w"))
