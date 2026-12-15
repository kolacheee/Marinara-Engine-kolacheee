"""r39 ornament check sheet: every ornament on a few faces x hairs, all three views, + raw/kept pixel counts."""
import numpy as np, sys, os
from PIL import Image
import split, heads, key_fit
from sheet import pal
P = pal('#c98d5e', '#3a2f4a', '#33457f', '#4a4352', '#d1a038')
names = [n for n in sys.argv[1:]] or [n[:-4] for n in sorted(os.listdir('codex39')) if len(n) == 6]
FACES = ['fa', 'fg', 'fe']; HAIRS = ['hd', 'hc', 'hb']
F = {n: split.face(n) for n in FACES}; Hh = {n: split.hair(n) for n in HAIRS}
rows = []
for n in names:
    o = split.ornament(n, 'codex39/'+n+'.png') if n[0] in 'etr' else None
    if o is None: continue
    print(n, {v: (int((o[v][0] > 0).sum()), o[v][2]) for v in heads.VIEWS})
    cells = []
    for fn, hn in zip(FACES, HAIRS):
        hd = split.combine(F[fn], Hh[hn], orns=[(n, o)])
        for v in heads.VIEWS: cells.append(heads.colour_head(hd[v], P, (60, 150, 90)))
    rows.append(np.concatenate(cells, 1))
A = np.concatenate(rows, 0); bg = np.array([200, 205, 190])
out = (A[..., :3]*(A[..., 3:]/255)+bg*(1-A[..., 3:]/255)).astype(np.uint8)
Image.fromarray(np.kron(out, np.ones((3, 3, 1), np.uint8))).save('/tmp/orn.png')
