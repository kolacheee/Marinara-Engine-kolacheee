import numpy as np, split, heads, key_fit
from PIL import Image
from sheet import pal
P = pal('#c98d5e', '#b8432a', '#33457f', '#4a4352', '#d1a038')
F = {n: split.face(n) for n in ('fa', 'fg', 'fe', 'kb')}
rows = []
for hn in ('hn', 'ho', 'hp', 'hq', 'hr'):
    H = split.hair(hn, f'codex39/{hn}.png'); cells = []
    print(hn, {v: int((H[v][0] > 0).sum()) for v in heads.VIEWS})
    for fn in ('fa', 'fg', 'kb'):
        hd = split.combine(F[fn], H); key_fit.backfill(hd)
        print('  ', fn, 'gaps', hd['_gaps'])
        cells += [heads.colour_head(hd[v], P, (60, 150, 90)) for v in heads.VIEWS]
    rows.append(np.concatenate(cells, 1))
B = split.hair('bg', 'codex39/bg.png'); cells = []
for fn, hn in (('fg', 'hp'), ('fe', 'ho'), ('fe', 'hd')):
    hd = split.combine(F[fn], split.hair(hn, f'codex39/{hn}.png') if hn[1] in 'po' else split.hair(hn), B); key_fit.backfill(hd)
    cells += [heads.colour_head(hd[v], P, (60, 150, 90)) for v in heads.VIEWS]
rows.append(np.concatenate(cells, 1))
A = np.concatenate(rows, 0); bg = np.array([200, 205, 190])
out = (A[..., :3]*(A[..., 3:]/255)+bg*(1-A[..., 3:]/255)).astype(np.uint8)
Image.fromarray(np.kron(out, np.ones((2, 2, 1), np.uint8))).save('/tmp/rh.png')
