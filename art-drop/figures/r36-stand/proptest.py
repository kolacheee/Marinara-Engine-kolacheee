import numpy as np, sys
from PIL import Image
import bodies, split, key_fit
from sheet import pal
P = pal('#c98d5e', '#2e2a33', '#33457f', '#4a4352', '#d1a038', lea='#5a3d2c')
f = split.face('fe'); h = split.hair('hd'); hd = split.combine(f, h); key_fit.backfill(hd)
rows = []
for kind, name, body in (('cane', 'cane-stand', 'codex36/o2-stand.png'), ('chair', 'chair-stand', None), ('peg', 'peg-stand', 'codex36/o2-stand.png'), ('arm', 'arm-stand', 'codex36/o2-stand.png')):
    pr, dr = bodies.load_prop(f'out/mob-guide-{name}.png', name, kind)
    if body: cells, _ = bodies.load_sheet(body, 'stand'); meta = bodies.META['stand']
    else: cells, _ = bodies.load_sheet('out/mob-guide-seat-stand.png', 'seat-stand'); meta = bodies.META['seat-stand']
    ims = []
    for i, d in enumerate(('front', 'side', 'back')):
        ims.append(bodies.figure(cells[i], meta[i], hd, d, P, (120, 80, 50), props=[pr[i]]))
        print(kind, d, pr[i]['n'], int(pr[i]['front'][0].astype(bool).sum()))
    rows.append(np.concatenate(ims, 1))
A = np.concatenate(rows, 0); bg = np.array([90, 110, 90])
out = (A[..., :3]*(A[..., 3:]/255)+bg*(1-A[..., 3:]/255)).astype(np.uint8)
Image.fromarray(np.kron(out, np.ones((2, 2, 1), np.uint8))).save('/tmp/proptest.png')
