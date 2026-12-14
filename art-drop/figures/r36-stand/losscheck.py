import numpy as np, sys
from PIL import Image
import heads, r34
from heads import *
from lossdiag import raw
rows=[]
for n in r34.H:
    R = raw(f'codex/{n}.png'); r=[]
    for v in VIEWS:
        med,f = R[v]; cls,tone = r34.H[n][v]
        lost = f & (cls==0); up = lost & (np.arange(WH)[:,None] <= AY+3*S)
        print(n, v, 'lost above pivot+3:', int(up.sum()), 'kept below pivot+3:', int(((cls>0)&(np.arange(WH)[:,None] > AY+3*S)).sum()))
        a = np.full((WH,WW,3),(255,0,255),np.uint8); a[f]=med[f]
        c = np.full((WH,WW,3),(255,0,255),np.uint8); c[cls>0]=med[cls>0]
        r.append(np.concatenate([a,c],1))
    rows.append(np.concatenate(r,1))
im = np.concatenate(rows,0)
Image.fromarray(im[:WH*5]).resize((im.shape[1]*2, WH*5*2), Image.NEAREST).save('out/lossA.png')
Image.fromarray(im[WH*5:]).resize((im.shape[1]*2, WH*4*2), Image.NEAREST).save('out/lossB.png')
