import numpy as np, sys, pickle
from PIL import Image, ImageDraw, ImageFont
import round5, split, key_fit
r34 = round5.r34
FACES = tuple(n for n in ('fa', 'fb', 'fc', 'fg', 'fe', 'fh', 'kc', 'kb') if __import__('os').path.exists('codex38/'+n+'.png')); HAIRS = tuple(n for n in ('ha', 'hb', 'hc', 'hd', 'he', 'hf', 'hg', 'hh', 'hi', 'hj', 'hk', 'hl', 'hm') if __import__('os').path.exists('codex38/'+n+'.png'))
OLD = ('t5', 'n7', 'n3', 'n6', 'c4')
OUT = {'fg': 'o2', 'fh': 'o2', 'kc': 'k1', 'fa': 'o3', 'fb': 'o3', 'fc': 'o3', 'fd': 'o2', 'fe': 'o2', 'ff': 'o2', 'ka': 'k1', 'kb': 'k2'}
F = {n: split.face(n) for n in FACES}; Hh = {n: split.hair(n) for n in HAIRS}
for n in OLD: Hh[n] = split.hair_of(r34.H[n])
f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
def head(fn, hn):
    hd = split.combine(F[fn], Hh[hn]); key_fit.backfill(hd); return hd
def matrix(hairs, dst, view=0, k=2):
    rows = []
    for fn in FACES:
        kid = fn[0] == 'k'; y0 = 66 if kid else 34; cs = []
        for hn in hairs:
            r34.H['zz'] = head(fn, hn)
            cs.append(round5.rgb(round5.fig('zz', OUT[fn], view))[y0:y0+116, 36:156])
        rows.append(np.concatenate(cs, 1))
    im = Image.fromarray(np.kron(np.concatenate(rows, 0), np.ones((k, k, 1), np.uint8))); d = ImageDraw.Draw(im)
    for i, hn in enumerate(hairs): d.text((i*120*k+6, 4), 'hair '+hn, font=f1, fill=(240, 236, 226))
    for j, fn in enumerate(FACES): d.text((6, j*116*k+24), 'face '+fn, font=f1, fill=(200, 220, 240))
    im.save(dst)
if __name__ == '__main__':
    R = '/mnt/project-files/figures/review/r36/'
    matrix(HAIRS, R+'mix-faces-x-new-hairs.png'); matrix(OLD, R+'mix-faces-x-kept-hairs.png')
    matrix(HAIRS, R+'mix-faces-x-new-hairs-side.png', 1); matrix(HAIRS+OLD, '/tmp/mix-back.png', 2, 1)
