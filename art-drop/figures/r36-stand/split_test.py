import numpy as np, sys
from scipy import ndimage as ndi
from PIL import Image, ImageDraw, ImageFont
import round5, split
r34 = round5.r34
def build(faces, hairs, old=()):
    F = {n: split.face(n) for n in faces}; Hh = {n: split.hair(n) for n in hairs}
    for n in old: Hh[n] = split.hair_of(r34.H[n])
    return F, Hh
def sheet(F, Hh, dst, o='o2', k=3):
    f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
    rows = []
    for fn in F:
        cells = []
        for hn in Hh:
            hd = split.combine(F[fn], Hh[hn]); r34.H['zz'] = hd
            fr = [round5.rgb(round5.fig('zz', o, i))[52:164, 40:152] for i in range(3)]
            im = np.kron(np.concatenate(fr, 1), np.ones((k, k, 1), np.uint8))
            p = Image.fromarray(im); ImageDraw.Draw(p).text((8, 6), f'face {fn} + hair {hn}', font=f1, fill=(240, 236, 226))
            cells.append(np.asarray(p)); print(fn, hn, 'gaps filled', hd['_gaps'], 'dropped', [Hh[hn][v][2] for v in ('front', 'side', 'back')])
        rows.append(np.concatenate(cells, 0))
    Image.fromarray(np.concatenate(rows, 1)).save(dst)
if __name__ == '__main__':
    F, Hh = build(('fa', 'fd'), ('ha', 'hd'), ('t5', 'n7'))
    for n in F: print(n, 'eyes', F[n]['_eyes'])
    sheet(F, Hh, '/tmp/split.png')
