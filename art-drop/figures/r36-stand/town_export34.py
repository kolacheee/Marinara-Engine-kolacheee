import numpy as np, sys
from PIL import Image
import r34
dst = sys.argv[1]
for c, n in zip('abcf', ['knight', 'mage', 'rogue', 'cleric']):
    A = np.zeros((768, 1344, 4), np.uint8)
    for r, (v, s) in enumerate([(0, 'walk-front'), (1, 'walk-side'), (2, 'walk-back')]):
        ST = r34.stand(c)
        cells = [r34.get(c, ST, v), r34.get(c, ST, v, 1), r34.get(c, ST, v, 0, True)] + [r34.get(c, s, i) for i in range(4)]
        for k, im in enumerate(cells):
            ys = np.nonzero(im[..., 3].any(1))[0]; sh = 255-np.nonzero(cells[0][..., 3].any(1))[0].max() if k < 3 else 255-max(np.nonzero(x[..., 3].any(1))[0].max() for x in cells[3:])
            out = np.zeros_like(im); out[sh:] = im[:256-sh] if sh > 0 else im
            A[r*256:(r+1)*256, k*192:(k+1)*192] = out
    Image.fromarray(A).save(f'{dst}/{n}.png')
Image.fromarray(A).save('out/atlas-check.png')
