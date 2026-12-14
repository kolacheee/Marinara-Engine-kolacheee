import numpy as np, r34, bodies, astra_fit as A
from scipy import ndimage as ndi
A.HD = '/tmp/r26h2/heads'
MAP = dict(a='ves', b='linn', c='sable', d='kit', g='nell', h='orin', j='pip', k='miri')
def stats(f, box):
    y0,y1,x0,x1 = box; f = f[y0:y1, x0:x1]
    a = f[...,3]>0; key = (f[...,0].astype(int)<<16)|(f[...,1].astype(int)<<8)|f[...,2]; key[~a] = -1
    n = a.sum()
    same = np.zeros(a.shape,int)
    for sy,sx in ((0,1),(0,-1),(1,0),(-1,0)): same += (np.roll(key,(sy,sx),(0,1))==key)
    orphan = (a & (same==0)).sum()/n
    # horizontal and vertical runs of length 1
    def runs(k):
        ch = np.concatenate([np.ones((k.shape[0],1),bool), k[:,1:]!=k[:,:-1], np.ones((k.shape[0],1),bool)],1)
        L=[]
        for r in range(k.shape[0]):
            idx = np.nonzero(ch[r])[0]; ln = np.diff(idx); val = k[r, idx[:-1]]
            L += list(ln[val>=0])
        return np.array(L)
    rh = runs(key); rv = runs(key.T)
    dark = a & (f[...,:3].astype(int).sum(2) < 150)
    # outline thickness: dark runs
    kd = np.where(dark, 1, np.where(a, 0, -1))
    dh = runs(np.where(kd==1,1,-1)); dv = runs(np.where(kd==1,1,-1).T)
    cols = len(np.unique(key[a]))
    return dict(orphan=orphan, run1=(np.mean(rh==1)+np.mean(rv==1))/2, run2=(np.mean(rh==2)+np.mean(rv==2))/2, dark1=(np.mean(dh==1)+np.mean(dv==1))/2, dark2=(np.mean(dh==2)+np.mean(dv==2))/2, dark3p=(np.mean(dh>=3)+np.mean(dv>=3))/2, colours=cols)
def avg(L): return {k: round(float(np.mean([d[k] for d in L])),3) for k in L[0]}
O=[];G=[];OB=[]
for c in MAP:
    for v in (0,1,2):
        kid = r34.CH[c]['o'][0]=='k'; x,y = bodies.META[('kid-' if kid else '')+'stand'][v]
        hb = (max(0,y-70), y+2, x-48, x+48); bb = (y+14, 256, 0, 192)
        fo = r34.get(c, r34.stand(c), v); fg = A.get(c, MAP[c], 'stand', v)
        O.append(stats(fo, hb)); G.append(stats(fg, hb)); OB.append(stats(fo, bb))
print('our heads  ', avg(O)); print('grid heads ', avg(G)); print('our bodies ', avg(OB))
