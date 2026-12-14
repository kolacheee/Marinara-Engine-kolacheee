import numpy as np, sys
from PIL import Image
import r34
BG = (58, 64, 82)
def sheet(chars, views, y0, x0=40, w=112, h=110, z=4, cols=4):
    cells = []
    for c in chars:
        for s, i in views:
            f = r34.get(c, r34.stand(c) if s == 'stand' else s, i)
            a = np.zeros((f.shape[0], f.shape[1], 3), np.uint8); a[:] = BG
            m = f[..., 3] > 0; a[m] = f[m][:, :3]
            cells.append(a[y0:y0+h, x0:x0+w])
    rows = [np.concatenate(cells[i:i+cols], 1) for i in range(0, len(cells), cols)]
    im = np.concatenate(rows, 0)
    return Image.fromarray(im).resize((im.shape[1]*z, im.shape[0]*z), Image.NEAREST)
if __name__ == '__main__':
    old = np.array(Image.open('/mnt/project-files/figures/review/r36/faces-zoom-fixed.png').convert('RGB'))
    print('bg', old[2,2], 'views', r34.VIEW)
    f = r34.get('a', r34.stand('a'), 0); print(f.shape)
    best = None
    for y0 in range(0, 140):
        for x0 in range(30, 52):
            a = np.zeros((256,192,3),np.uint8); a[:] = old[2,2]; m = f[...,3]>0; a[m]=f[m][:,:3]
            c = a[y0:y0+110, x0:x0+112]
            if c.shape[:2] != (110,112): continue
            e = (np.abs(c.astype(int)-old[:440:4,:448:4].astype(int)).sum(2)>30).sum()
            if best is None or e < best[0]: best = (e, y0, x0)
    print(best)
