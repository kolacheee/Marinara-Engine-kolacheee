"""last pass over every outfit cell: stray flecks of another colour, grainy shading, open soles"""
import numpy as np
from scipy import ndimage as ndi
K3=np.ones((3,3),bool)
def clean_cell(m,t,log=None):
    m,t=m.copy(),t.copy()
    # 1. a fleck of up to 3 art px of one material, set in one other material, takes it (metal stays: buttons, buckles)
    for k in (1,3,4,5,6,8,7):
        lab,n=ndi.label(m==k,K3)
        if not n: continue
        obj=ndi.find_objects(lab)
        for j,sl in enumerate(obj,1):
            sl=tuple(slice(max(0,s.start-1),s.stop+1) for s in sl); c=lab[sl]==j; z=int(c.sum())
            if z>(12 if k!=7 else 3): continue
            ring=ndi.binary_dilation(c,K3)&~c; v=m[sl][ring]
            b=np.bincount(v[(v!=9)&(v!=0)],minlength=14)
            if not b.sum() or (v==0).mean()>.15: continue
            q=int(b.argmax())
            if b[q]/len(v)<.55 or b[q]/b.sum()<.85: continue
            m[sl][c]=q; t[sl][c]=int(np.median(t[sl][ring&(m[sl]==q)]))
            if log is not None: log.append((k,q,z))
    # 2. grain: single light or dark pixels inside one material
    for k in (1,3,4,5,6,8):
        km=m==k
        if not km.any(): continue
        for v in range(4):
            lab,n=ndi.label(km&(t==v))
            if not n: continue
            sz=ndi.sum(km,lab,range(1,n+1))
            for j,sl in enumerate(ndi.find_objects(lab),1):
                if sz[j-1]>2: continue
                sl=tuple(slice(max(0,s.start-1),s.stop+1) for s in sl); c=lab[sl]==j; ring=ndi.binary_dilation(c)&~c; same=ring&km[sl]
                if same.sum()<.75*ring.sum(): continue
                t[sl][c]=int(np.round(np.median(t[sl][same])))
    # 3. soles: whatever stands on the ground ends in an outline
    ys=np.nonzero((m>0).any(1))[0]
    if len(ys):
        y=ys.max()
        if (m[y]!=9)[m[y]>0].mean()>.3:
            if y+2<m.shape[0]: r=m[y]>0; m[y+1:y+3,r]=9; t[y+1:y+3,r]=0
            else: r=m[y]>0; m[y-1:y+1,r]=9; t[y-1:y+1,r]=0
    return m,t
