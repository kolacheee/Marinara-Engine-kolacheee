"""r39 body types: each body-type outfit next to the same outfit on the standard body, same head and colours (one thing varies)."""
import numpy as np, sys
from PIL import Image
import r34, split, key_fit
from sheet import pal
W = split.combine(split.face('fa'), split.hair('hb')); key_fit.backfill(W); r34.H['_w'] = W
M = split.combine(split.face('fe'), split.hair('hd')); key_fit.backfill(M); r34.H['_m'] = M
WOMEN = {'o3', 'o5', 'o6', 'o7', 'd2', 'g2', 'e2'}
P = pal('#c98d5e', '#4a3428', '#7a4a3a', '#3f5f7a', '#d1a038', lea='#5a3d2c')
rows = []; lab = []
bts = sorted({o for (o, s) in r34.B if '-' in o and o.split('-')[0] in r34._gbt.TYPES})
for bo in bts:
    bt, o = bo.split('-', 1)
    head = '_w' if o in WOMEN else '_m'
    cells = []
    for oo in ([o] if (o, 'stand') in r34.B else []) + [bo]:
        r34.CH['_c'] = dict(head=head, o=oo, p=P, eye=(60, 150, 90))
        cells += [r34.get('_c', 'stand', i) for i in range(3)]
        if oo == bo: cells += [r34.get('_c', 'walk-side', i) for i in range(4) if (bo, 'walk-side') in r34.B]
    row = np.concatenate(cells, 1); rows.append(row); lab.append(bo); print(bo, row.shape)
w = max(r.shape[1] for r in rows)
A = np.concatenate([np.pad(r, ((0, 0), (0, w-r.shape[1]), (0, 0))) for r in rows], 0)
bg = np.array([58, 66, 84]); out = (A[..., :3]*(A[..., 3:]/255)+bg*(1-A[..., 3:]/255)).astype(np.uint8)
Image.fromarray(out).save(sys.argv[1] if len(sys.argv) > 1 else '/tmp/bt.png')
