import numpy as np
from PIL import Image
import town9 as T9, bodies, heads
from sheet import pal
P = pal('#c98d5e', '#d8cdb4', '#33457f', '#4a4352', '#d1a038')
rows = []
for key in ['fh+hb+re', 'fa+hj', 'fc+hf+tb', 'kc+hk']:
    h = T9.mk(*([key.split('+')[0], key.split('+')[1]] + ([None, tuple(key.split('+')[2:])] if len(key.split('+')) > 2 else [])))
    H = T9.r34.H[h]; cells = []
    for d in heads.VIEWS:
        for s_ in (0, -1, 1):
            cells.append(heads.colour_head(bodies.sway_head(H[d], s_), P, (60, 150, 90))[60:170])
    rows.append(np.concatenate(cells, 1))
A = np.concatenate(rows, 0); bg = np.array([200, 205, 190])
out = (A[..., :3]*(A[..., 3:]/255)+bg*(1-A[..., 3:]/255)).astype(np.uint8)
Image.fromarray(np.kron(out, np.ones((3, 3, 1), np.uint8))).save('/tmp/sway.png')
