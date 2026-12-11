import numpy as np, sys
from PIL import Image
import sheet
dst = sys.argv[1]
for c, n in zip('abcd', ['knight', 'mage', 'rogue', 'cleric']):
    im = sheet.get(c, 'idle', 'front')
    ys = np.nonzero(im[..., 3].any(1))[0]
    sh = 127-ys.max(); out = np.zeros_like(im); out[sh:] = im[:128-sh]
    print(c, 'height px', ys.max()-ys.min()+1)
    Image.fromarray(out).save(f'{dst}/{n}.png')
