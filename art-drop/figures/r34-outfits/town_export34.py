import numpy as np, sys
from PIL import Image
import r34
dst = sys.argv[1]
for c, n in zip('abcf', ['knight', 'mage', 'rogue', 'cleric']):
    A = np.zeros((384, 672, 4), np.uint8)
    for r, (v, s) in enumerate([(0, 'walk-front'), (1, 'walk-side'), (2, 'walk-back')]):
        cells = [r34.get(c, 'idle', v), r34.get(c, 'idle', v, 1), r34.get(c, 'idle', v, 0, True)] + [r34.get(c, s, i) for i in range(4)]
        for k, im in enumerate(cells):
            ys = np.nonzero(im[..., 3].any(1))[0]; sh = 127-np.nonzero(cells[0][..., 3].any(1))[0].max() if k < 3 else 127-max(np.nonzero(x[..., 3].any(1))[0].max() for x in cells[3:])
            out = np.zeros_like(im); out[sh:] = im[:128-sh] if sh > 0 else im
            A[r*128:(r+1)*128, k*96:(k+1)*96] = out
    Image.fromarray(A).save(f'{dst}/{n}.png')
Image.fromarray(A).resize((1344, 768), Image.NEAREST).save('out/atlas-check.png')
