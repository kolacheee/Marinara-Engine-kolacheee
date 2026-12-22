import sys; sys.path.insert(0,'/home/user/ow/spr')
from lib import *
from multiprocessing import Pool
from PIL import ImageDraw
W=mk('fa','hb'); M=mk('fe','hd'); K=mk('kc','c4'); Kg=mk('kb','hk')
WOMEN={'o3','o5','o6','o7','d2','g2','e2','k2'}
P=pal('#c98d5e','#4a3428','#7a4a3a','#3f5f7a','#d1a038',lea='#5a3d2c')
OS=sorted({o for o,s in r34.B if (o,'stand') in r34.B and (o,'walk-back') in r34.B or o.startswith('seat')})
def one(o):
    b=o.split('-')[-1]; h=Kg if b=='k2' else K if b=='k1' else W if b in WOMEN else M
    cells=[c for c in CELLS if (o,c[0]) in r34.B and c[1]<len(r34.B[(o,c[0])])]
    cs=fig(h,o,P,cells=cells,props=[r34.prop_way('chair','oak-brass')] if o.startswith('seat') else [r34.prop_way('cane','oak-brass')] if o.startswith('cane') else ())
    rep=[]
    for (s,i),c in zip(cells,cs):
        a=c[...,3]>0; lab,n=ndi.label(a,np.ones((3,3))); sz=sorted(ndi.sum(a,lab,range(1,n+1)))[::-1]
        ho=ndi.binary_fill_holes(a)&~a; hl,hn=ndi.label(ho); hs=[int(x) for x in ndi.sum(ho,hl,range(1,hn+1))] if hn else []
        if n>1: rep.append((s,i,'pieces',[int(x) for x in sz[1:]]))
        if any(x<=40 for x in hs): rep.append((s,i,'holes',[x for x in hs if x<=40]))
    return o,strip(cs),rep
if __name__=='__main__':
    print(OS)
    with Pool(4) as p: R=p.map(one,OS)
    pickle.dump(R,open('/tmp/qc1.pkl','wb'))
    for o,A,rep in R: print(o,A.shape,rep)
    n=5
    for q in range(0,len(R),n):
        G=R[q:q+n]; w=max(A.shape[1] for _,A,_ in G); S=np.zeros((236*len(G),w,3),np.uint8)
        for j,(o,A,_) in enumerate(G): S[j*236:(j+1)*236,:A.shape[1]]=on(A)
        im=Image.fromarray(S); d=ImageDraw.Draw(im)
        for j,(o,_,_) in enumerate(G): d.text((4,j*236+2),o,fill=(255,255,255))
        im.save(f'/tmp/qc1-{q//n}.png')
