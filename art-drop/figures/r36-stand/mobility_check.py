"""r40 mobility check: cane, wheelchair, peg leg and metal arm on outfits, stand (3 views) + side and front walk/push."""
import numpy as np, sys
from PIL import Image
import r34, split, key_fit
from sheet import pal
W = split.combine(split.face('fb'), split.hair('hi')); key_fit.backfill(W); r34.H['_w'] = W
M = split.combine(split.face('fh'), split.hair('he'), split.hair('bc')); key_fit.backfill(M); r34.H['_m'] = M
P = pal('#c98d5e', '#8e8e96', '#3f5f7a', '#6b5a48', '#d1a038', lea='#5a3d2c')
rows = []; WAYS = sorted(r34.PROP_WAYS)
for j, (name, head, o, kinds) in enumerate((('cane men', '_m', 'cane-o2', ['cane']), ('cane women', '_w', 'cane-o7', ['cane']),
                              ('chair women', '_w', 'seat-o3', ['chair']), ('chair men', '_m', 'seat-o4', ['chair']),
                              ('peg', '_m', 'o4', ['peg']), ('peg', '_m', 'o9', ['peg']), ('arm', '_w', 'o6', ['arm']), ('arm', '_m', 'o2', ['arm']))):
    if (o, 'stand') not in r34.B: print('missing', o); continue
    r34.CH['_c'] = dict(head=head, o=o, p=P, eye=(60, 150, 90), props=[r34.prop_way(k, WAYS[j % len(WAYS)]) for k in kinds])   # each row another colourway
    cells = [r34.get('_c', 'stand', i) for i in range(3)] + [r34.get('_c', 'walk-side', i) for i in range(4)] + [r34.get('_c', 'walk-front', i) for i in range(4)]
    rows.append(np.concatenate(cells, 1)); print(name, o, WAYS[j % len(WAYS)])
A = np.concatenate(rows, 0); bg = np.array([58, 66, 84]); out = (A[..., :3]*(A[..., 3:]/255)+bg*(1-A[..., 3:]/255)).astype(np.uint8)
Image.fromarray(out).save(sys.argv[1] if len(sys.argv) > 1 else '/tmp/mob.png')
