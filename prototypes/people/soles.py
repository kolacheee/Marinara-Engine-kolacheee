"""the loader's window ends a hair above the ground: read the 4 art px below it, so soles are whole. -> soles.pkl {(o,s):[(m,t) 8 rows]}"""
import sys; sys.path.insert(0,'/home/user/ow/spr')
from lib import *
from multiprocessing import Pool
import lattice
exec(open('/tmp/foot.py').read().split('def raw')[1].join(['def raw','']).split('\nfor (o,s)')[0])
S,K,WW,WH,Y0,YTOP=bodies.S,bodies.K,bodies.WW,bodies.WH,bodies.Y0,bodies.YTOP
def one(k):
    o,s=k; p=raw(o,s); n=r34.meta_name(o,s)
    if s=='idle' or not p: return k,None
    img=np.array(Image.open(p).convert('RGB').resize((1536,1024),Image.BOX)).astype(int)
    gp=f'out/body-guide-{n}.png'
    if not os.path.exists(gp): gp=f'out/mob-guide-{n}.png'
    if not os.path.exists(gp): gp=f'out/mob-guide-{n.replace("walk","push")}.png'
    guide=np.array(Image.open(gp).convert('RGB')).astype(int)
    M=bodies.META[n]; dx,dy=bodies.drift(img,guide,max(0,(M[0][1]-YTOP-34*S)*K)); img=np.roll(img,(-dy,-dx),(0,1)); out=[]
    if o.startswith('cane'):
        r,g,b=img[...,0],img[...,1],img[...,2]; img[(r>190)&(g>70)&(g<175)&(b<90)&(r-g>60)]=(255,0,255)
    for i,(nx,ny) in enumerate(M):
        H=WH+8; med,fl,_=lattice.sample(img,heads.is_bg,i*WW*K,Y0,WW*K,WH*K,K,(i*WW*K+(nx-24*S)*K+K//2,Y0+(ny-YTOP)*K+K//2),(H,WW),(nx-24*S,ny-YTOP))
        # rows the fitted grid does have beyond the window, then the plain grid below them
        m2,f2,_=lattice.sample(img,heads.is_bg,i*WW*K,Y0,WW*K,H*K,K,(i*WW*K+(nx-24*S)*K+K//2,Y0+(ny-YTOP)*K+K//2),(H,WW),(nx-24*S,ny-YTOP))
        same=(f2[WH-6:WH]==fl[WH-6:WH]).mean()
        mat,tone=bodies.classify(m2.reshape(-1,3)); mat=mat.reshape(H,WW); tone=tone.reshape(H,WW); mat[~f2]=0
        out.append((mat[WH:],tone[WH:],round(float(same),2)))
    return k,out
if __name__=='__main__':
    with Pool(4) as p: R=dict(p.map(one,list(r34.B),chunksize=1))
    pickle.dump(R,open('/home/user/ow/spr/soles.pkl','wb'))
    print({k:[(int((c[0]>0).sum()),c[2]) for c in v] for k,v in R.items() if v and any((c[0]>0).any() for c in v)})
