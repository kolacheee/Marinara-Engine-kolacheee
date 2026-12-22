"""our figures are drawn in dots of two pixels with a full dark dot round everything: bring the new layers to the same grain,
and let the shoulders fall the way they do on the rest of the people"""
import numpy as np
from scipy import ndimage as ndi
def droop(c,t,view,cx,ny,inner=2,outer=9,reach=52,skirt=None):
    """columns away from the neck sink at the top and are taken up again by the elbow"""
    H,W=c.shape; o=np.zeros_like(c); u=np.zeros_like(t); xs=np.abs(np.arange(W)-cx)
    if view=='side': s=np.clip((xs-0)/14,0,1)*3+2
    else: s=inner+(outer-inner)*np.clip((xs-8)/18,0,1)**1.15
    ys=np.arange(H); top=ny-6
    for x in range(W):
        k=s[x]; end=ny+reach; src=ys.astype(float).copy(); m=(ys>=top)&(ys<end); f=(end-ys[m])/(end-top); src[m]=ys[m]-k*f**1.6*1.0
        src=np.clip(np.round(src),0,H-1).astype(int); o[:,x]=c[src,x]; u[:,x]=t[src,x]
    return o,u
def grain(c,t,fine=(11,10,12),line=True,keep=False):
    """2x2 dots: the commonest family wins, small bright things and lines keep their place, then one dark dot all round"""
    H,W=c.shape; B=c[:H//2*2,:W//2*2].reshape(H//2,2,W//2,2).transpose(0,2,1,3).reshape(H//2,W//2,4); Tn=t[:H//2*2,:W//2*2].reshape(H//2,2,W//2,2).transpose(0,2,1,3).reshape(H//2,W//2,4).astype(int)
    fg=(B>0).sum(2)>=2; ks=[k for k in np.unique(c) if k]; best=np.zeros(B.shape[:2]); C=np.zeros(B.shape[:2],np.uint8)
    for k in ks:
        w=(B==k).sum(2)*(1. if k!=9 else .9)+(np.isin(k,(7,8,5))*.35 if k!=9 else 0)*((B==k).any(2)); w=np.where((B==k).any(2),w,0); m=w>best; C[m]=k; best[m]=w[m]
    for k in fine: C[(B==k).sum(2)>=2]=k
    C[~fg]=0; n=(B==C[...,None]); T=np.where(n.any(2),(np.where(n,Tn,0).sum(2)/np.maximum(n.sum(2),1)+(.25 if keep else .5)).astype(int),0)
    if not keep:   # a fold is thinner than a dot: where two of the four are darker than the rest, the dot is the fold
        near=np.sort(np.where(n,Tn,9),2)[:,:,1]; T=np.where((near<T)&np.isin(C,(1,3,4,6,8)),near,T)
    # lone dots inside a family
    for k in ks:
        if k in fine or k==9: continue
        l,q=ndi.label(C==k,np.ones((3,3))); sz=ndi.sum(C==k,l,range(q+1)) if q else [0]; tiny=(C==k)&(np.asarray(sz)[l]<2)
        if tiny.any():
            ix=ndi.distance_transform_edt(tiny|(C==0)|(C==9),return_indices=True)[1]; C=np.where(tiny,C[ix[0],ix[1]],C); T=np.where(tiny,T[ix[0],ix[1]],T)
    # shades: a lone dot of shade is noise
    for _ in range(0 if keep else 1):
        P=np.pad(T,1,mode='edge'); Q=np.pad(C,1); same=[(Q[1+a:Q.shape[0]-1+a,1+b:Q.shape[1]-1+b]==C)&(P[1+a:P.shape[0]-1+a,1+b:P.shape[1]-1+b]==T) for a,b in((0,1),(0,-1),(1,0),(-1,0))]; lone=(sum(x.astype(int) for x in same)==0)&(C>0)&(C!=9)&~np.isin(C,fine)
        nb=np.stack([np.where(Q[1+a:Q.shape[0]-1+a,1+b:Q.shape[1]-1+b]==C,P[1+a:P.shape[0]-1+a,1+b:P.shape[1]-1+b],-1) for a,b in((0,1),(0,-1),(1,0),(-1,0))]); v=np.stack([(nb==k).sum(0) for k in range(4)]); T=np.where(lone&(v.max(0)>0),v.argmax(0),T)
    # and shades lie in patches: each dot takes the shade most of its neighbours have, its own counting double
    v=np.stack([ndi.convolve(((T==k)&(C>0)&(C!=9)).astype(int),np.array([[1,1,1],[1,2,1],[1,1,1]]),mode='constant') for k in range(4)]); same=np.isin(C,(1,2,3,4,6,8))&(not keep)&np.isin(C,(1,2)); T=np.where(same,v.argmax(0),T)
    if line:   # outline: a dot of dark where the figure meets the air. Thin things grow by it, the rest carries it inside
        four=ndi.generate_binary_structure(2,1); edge=(C>0)&ndi.binary_dilation(C==0,four); solid=ndi.binary_dilation(ndi.binary_erosion(C>0,four),four)
        C=np.where(edge&solid,9,C); thin=(C>0)&(C!=9)&ndi.binary_dilation(C==0,four); ring=(C==0)&ndi.binary_dilation(thin,four); C=np.where(ring,9,C)
    T=np.where(C==9,0,T); k=np.ones((2,2),np.uint8); return np.kron(C,k).astype(np.uint8),np.kron(T,k).astype(np.uint8)
