import numpy as np, sys
from PIL import Image
import heads
from heads import *
def raw(path, src=None):
    img = np.array(Image.open(path).convert('RGB').resize((1536,1024), Image.BOX)).astype(int) if src is None else src
    if src is None:
        dx,dy = drift(img); img = np.roll(img,(-dy,-dx),(0,1))
    out={}
    for i,v in enumerate(VIEWS):
        cell = img[Y0:Y0+WH*K, X0+i*WW*K:X0+(i+1)*WW*K].reshape(WH,K,WW,K,3).transpose(0,2,1,3,4).reshape(WH,WW,K*K,3)
        fg = ~is_bg(cell); filled = fg.mean(2)>=.5
        med = np.zeros((WH,WW,3),int)
        for y,x in zip(*np.nonzero(filled)): med[y,x]=np.median(cell[y,x][fg[y,x]],0)
        out[v]=(med,filled)
    return out
if __name__=='__main__':
    G = raw(None, GUIDE)
    rows=[]
    for n in sys.argv[1:]:
        R = raw(f'codex/{n}.png')
        for v in VIEWS:
            med,f = R[v]; gm,gf = G[v]
            a = np.full((WH,WW,3),(255,0,255),np.uint8); a[f]=med[f]
            b = np.full((WH,WW,3),(255,0,255),np.uint8); b[gf]=gm[gf]
            same = f & gf & (np.abs(med-gm).sum(2) < 60)
            c = a.copy(); c[same]=(0,255,255)
            rows.append(np.concatenate([a,b,c],1))
    im = np.concatenate(rows,0)
    Image.fromarray(im).resize((im.shape[1]*3, im.shape[0]*3), Image.NEAREST).save('out/diag.png')
