import numpy as np, sys, r34, heads
from PIL import Image
from lossdiag import raw
def rgb(f, bg=(255,0,255)):
    a = np.zeros(f.shape[:2]+(3,), np.uint8); a[:] = bg; m = f[..., 3] > 0; a[m] = f[m][:, :3]; return a
def bodyonly(c, v):
    hn = r34.CH[c]['head']; sv = r34.H[hn]
    r34.H[hn] = {d: (np.zeros_like(x[0]), x[1]) for d, x in sv.items()}
    f = r34.get(c, 'stand', v); r34.H[hn] = sv; return f
def view(c, v, cx, cy, r=28, z=7):
    k = r34.CH[c]; d = ('front','side','back')[v]
    fr = rgb(r34.get(c,'stand',v)); bo = rgb(bodyonly(c,v))
    hd = heads.colour_head(r34.H[k['head']][d], k['p'], k['eye'])
    # where is the head pasted: find offset by matching
    full = r34.get(c,'stand',v); best=None
    for oy in range(0,140):
        for ox in range(30,70):
            sub = full[oy:oy+128, ox:ox+96]
            if sub.shape[:2]!=(128,96): continue
            m = hd[...,3]>0
            e = (np.abs(sub[m].astype(int)-hd[m].astype(int)).sum(1)>0).sum()
            if best is None or e<best[0]: best=(e,oy,ox)
    _,oy,ox = best
    med,f = raw(f"codex/{k['head']}.png")[d]
    rw = np.full((256,192,3),(255,0,255),np.uint8); t = np.full((128,96,3),(255,0,255),np.uint8); t[f]=med[f]; rw[oy:oy+128, ox:ox+96] = t
    ho = np.full((256,192,3),(255,0,255),np.uint8); ho[oy:oy+128, ox:ox+96] = rgb(hd)
    sl = (slice(cy-r,cy+r), slice(cx-r,cx+r))
    row = np.concatenate([rw[sl], ho[sl], bo[sl], fr[sl]],1)
    return np.array(Image.fromarray(row).resize((row.shape[1]*z,row.shape[0]*z),Image.NEAREST)), (oy,ox)
if __name__=='__main__':
    for name,(c,v,cx,cy) in dict(p1=('g',0,96,130), p2=('i',0,90,130), p3=('c',0,120,130), p4=('b',0,85,128), p5=('g',2,96,125)).items():
        im,o = view(c,v,cx,cy); Image.fromarray(im).save(f'out/{name}.png'); print(name, o)
