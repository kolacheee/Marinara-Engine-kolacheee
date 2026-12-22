"""layers.pkl + soles + fleck cleaning -> clean.pkl (what every later step loads)"""
import sys; sys.path.insert(0,'/home/user/ow/spr')
from lib import *; from clean import clean_cell,K3
from multiprocessing import Pool
S0=pickle.load(open('/home/user/ow/spr/soles.pkl','rb'))
SMOOTH={'tall-o6':(3,),'dwarf-d1':()}      # cloth drawn as noise: each pixel takes the commonest shade round it
def one(k):
    o,s=k; out=[]; log=[]
    for i,c in enumerate(r34.B[k]):
        c0=c; m,t=c[0].copy(),c[1].copy(); so=(S0.get(k) or [None]*9)[i] if S0.get(k) else None
        em,et=(so[0].copy(),so[1].copy()) if so else (np.zeros((8,96),m.dtype),np.zeros((8,96),t.dtype))
        for r in range(8):
            up=(m[-1] if r==0 else em[r-1]); a=(em[r]>0)&(em[r]!=9); q=a&(up>0)&(up!=9); em[r][q]=up[q]
        # only what hangs on to the figure above
        full=np.concatenate([m,em]); ft=np.concatenate([t,et]); lab,n=ndi.label(full>0,K3)
        for j in range(1,n+1):
            y=np.nonzero((lab==j).any(1))[0]
            if y.min()>=192: full[lab==j]=0
        for cl in SMOOTH.get(o,()):
            km=full==cl
            if km.any(): cnt=np.stack([ndi.uniform_filter(((ft==v)&km).astype(float),5) for v in range(4)]); ft[km]=cnt.argmax(0)[km]
        full,ft=clean_cell(full,ft,log)
        # white flecks left in a coat's outline (o2, tall-o2) are outline; skin-coloured marks on a vest's back (short-o4) are vest
        lab,n=ndi.label(full==8,K3)
        for j in range(1,n+1):
            c=lab==j
            if c.sum()>14: continue
            v=full[ndi.binary_dilation(c,K3)&~c]
            if (v==0).any() and np.isin(v,(0,9,3)).mean()>.95: full[c]=9; ft[c]=0
        if o=='short-o4' and s=='walk-back' or (o,s,i)==('short-o4','stand',2):
            lab,n=ndi.label(np.isin(full,(1,7)),K3)
            for j in range(1,n+1):
                c=lab==j; v=full[ndi.binary_dilation(c,K3)&~c]
                if c.sum()<60 and (v==0).sum()==0 and (v==3).mean()>.5: full[c]=3; ft[c]=2
        out.append((full,ft)+tuple(c0[2:]))
    return k,out,len(log)
def hairfix(cls,tone):
    """a flat patch of the deepest shade in the hair reads as a hole: inside it takes the next shade"""
    d=(cls==2)&(tone==0); core=ndi.binary_opening(d,np.ones((6,6)))
    inner=ndi.binary_erosion(core,K3); tone=np.where(core,1,tone); return tone
if __name__=='__main__':
    with Pool(4) as p: R=p.map(one,list(r34.B),chunksize=4)
    D['B']={k:v for k,v,_ in R}; print('flecks',sum(n for *_,n in R),{k:n for k,_,n in R if n>25})
    for pr in D['PROPS'].values():
        for cells in pr.values():
            for c in cells:
                for q in ('back','front'):
                    if q in c and c[q] is not None: c[q]=tuple(np.concatenate([a,np.zeros((8,)+a.shape[1:],a.dtype)]) if a.shape[0]==192 else a for a in c[q])
    for h in D['Hh'].values():
        for v in ('front','side','back'):
            c=h[v]; h[v]=(c[0],hairfix(c[0],c[1]))+tuple(c[2:])
    for k in [k for k in D['H'] if k.startswith('f') or k.startswith('k')]: 
        if '+' in k: del D['H'][k]
    D['WH']=200; pickle.dump(D,open('/home/user/ow/spr/clean.pkl','wb'))
