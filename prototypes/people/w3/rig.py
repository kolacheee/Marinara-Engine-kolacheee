"""our 3D people, rendered on the drawings' own grid (192 x 256, two dots per art pixel), wearing anything built of solids.
parts: [(name, class, solid)] or with a 4th entry, how it follows the bones ('auto', 'skirt', a bone's name, or a function)"""
import sys,os; R='/home/user/ow/fig/art-drop/figures/r36-stand'; os.chdir(R); sys.path[:0]=['/home/user/ow/spr','/tmp/stub',R,R+'/../r30-3d']
import numpy as np, pickle, hashlib
import render, model as m
from model import *
from scipy import ndimage as ndi
import guide_body as gb
S=2; W,H=192,256
m.RES=.0075
gb.b=dict(gb.b)
SK={'skirt','dress','coat','trim','trim2','hem','beads','over','kasaya','tunic','armor','rows','fauld','tabard','gambeson','cuirass','edge','body_','patch'}      # cloth that hangs over both legs
def weights(parts,v,vp):
    A=auto_weights(v); out=A.copy()
    for i,p in enumerate(parts):
        k=vp==i; how=p[3] if len(p)>3 else 'skirt' if p[0] in SK else 'auto'
        if not k.any() or how=='auto': continue
        if callable(how): out[k]=how(v[k])
        elif how=='skirt': out[k]=skirt_weights(v[k],.555,.46,.45)
        elif how=='long': out[k]=skirt_weights(v[k],.56,.4,.62)
        elif how=='legs':       # never pulled along by a hand hanging next to the hip
            w=A[k].copy(); w[:,[BI[b] for b in BONES if 'arm' in b or 'hand' in b]]=0; w[:,BI['hips']]+=1e-6; out[k]=w/w.sum(1,keepdims=True)
        elif how=='arms': 
            w=A[k]; ks=[BI[b] for b in('uarm.L','farm.L','uarm.R','farm.R')]; q=np.zeros_like(w); q[:,ks]=w[:,ks]+1e-9; out[k]=q/q.sum(1,keepdims=True)
        else: out[k]=one(v[k],how)
    return out
def mesh(parts): 
    v,f,fm,vp,fp=mesh_layer([p[:3] for p in parts]); return dict(v=v,f=f,W=weights(parts,v,vp),fm=fm,fp=fp)
def raster(V,f,code,cam,SS=3):
    fd,u,r=cam; pp=render.PPU*S*SS; hs,ws=H*SS,W*SS
    sx=V@r*pp+render.CX*S*SS; sy=render.BASE*S*SS-V@u*pp; z=V@fd
    fn=np.cross(V[f[:,1]]-V[f[:,0]],V[f[:,2]]-V[f[:,0]]); vn=np.zeros_like(V)
    for k in range(3): np.add.at(vn,f[:,k],fn)
    vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-12
    # triangles are about as small as a dot: sample each on a small barycentric lattice, nearest wins
    n=5; B=np.array([(i/n,j/n,1-i/n-j/n) for i in range(n+1) for j in range(n+1-i)])
    X=(sx[f]@B.T).ravel(); Y=(sy[f]@B.T).ravel(); Z=(z[f]@B.T).ravel(); T=np.repeat(np.arange(len(f)),len(B))
    x=np.floor(X).astype(int); y=np.floor(Y).astype(int); ok=(x>=0)&(x<ws)&(y>=0)&(y<hs); idx=y[ok]*ws+x[ok]; o=np.lexsort((Z[ok],idx)); idx=idx[o]; first=np.r_[True,idx[1:]!=idx[:-1]]
    q=idx[first]; t=T[ok][o][first]; zz=Z[ok][o][first]; mat=np.zeros(hs*ws,np.uint16); dep=np.full(hs*ws,1e9,np.float32); nr=np.zeros((hs*ws,3),np.float32)
    mat[q]=code[t]; dep[q]=zz; nn=vn[f[t]].mean(1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9; nr[q]=np.stack([nn@r,nn@u,-(nn@fd)],1)
    return mat.reshape(hs,ws),dep.reshape(hs,ws),nr.reshape(hs,ws,3)
def down(mat,dep,nrm,SS=3):
    b=mat.reshape(H,SS,W,SS).transpose(0,2,1,3).reshape(H,W,SS*SS); d=dep.reshape(H,SS,W,SS).transpose(0,2,1,3).reshape(H,W,SS*SS); n=nrm.reshape(H,SS,W,SS,3).transpose(0,2,1,3,4).reshape(H,W,SS*SS,3)
    counts=(b[...,:,None]==b[...,None,:]).sum(3)*(b>0); pm=np.take_along_axis(b,counts.argmax(2)[...,None],2)[...,0]; fill=(b>0).mean(2)>=.5; pm=np.where(fill,pm,0).astype(np.uint16)
    sel=(b==pm[:,:,None])&fill[:,:,None]; c=np.maximum(sel.sum(2),1); pd=np.where(fill,np.where(sel,d,0).sum(2)/c,1e9); pn=(n*sel[...,None]).sum(2)/c[...,None]; pn/=np.linalg.norm(pn,axis=2,keepdims=True)+1e-9
    return pm,pd.astype(np.float32),pn
CELLS=[('stand',i,m.neutral(),d) for i,d in enumerate(('front','side','back'))]+[(f'walk-{d}',i,m.walk(q/8),d) for d in ('front','side','back') for i,q in enumerate((2,4,6,0))]
def frame(M,pose,d,bt=None,kid=False):
    G=m.fk(pose); cam=render.camera(d); V=m.skin(M['v'],M['W'],G); P3=(G[BI['head']]@np.array([*PIVOT['head'],1.]))[:3]
    if kid: V=gb.kidify(V,P3)
    if bt: gb.b['W']=M['W']; V,_=gb.shape(V,P3,*gb.BODY[bt],G)
    side=np.where(M['W'][:,[BI[b] for b in BONES if b.endswith('.L')]].sum(1)[M['f']].mean(1)>.5,1,np.where(M['W'][:,[BI[b] for b in BONES if b.endswith('.R')]].sum(1)[M['f']].mean(1)>.5,2,0))
    code=M['fm'].astype(np.uint16)|(side.astype(np.uint16)<<4)|((M['fp']%63).astype(np.uint16)<<6)
    pm,pd,pn=down(*raster(V,M['f'],code,cam)); tone,line=render.shade(pm,pd,pn,d); c=(pm&15).astype(np.uint8); om=ndi.binary_dilation(c>0,np.ones((3,3)),iterations=1)&(c==0)
    tone=np.where(line,0,tone); c=np.where(om,9,c); tone=np.where(om,0,tone); return c,tone.astype(np.uint8)
def cells(parts,bt=None,kid=False):
    M=mesh(parts); return {(v,i):tuple(x[56:256,48:144] for x in frame(M,p,d,bt,kid)) for v,i,p,d in CELLS}
