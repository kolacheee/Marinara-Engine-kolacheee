import numpy as np, sys, pickle
from PIL import Image, ImageDraw, ImageFont
import round5, split, key_fit
r34 = round5.r34
FACES = ('fa', 'fb', 'fc', 'fd', 'fe', 'ff', 'ka', 'kb'); HAIRS = ('ha', 'hb', 'hc', 'hd', 'he', 'hf', 'hg', 'hh')
F = {n: split.face(n) for n in FACES}; Hh = {n: split.hair(n) for n in HAIRS}
BALD = {v: (np.zeros((160, 96), int), np.zeros((160, 96), int), 0) for v in ('front', 'side', 'back')}
f1 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
def cell(fn, hn, o, k=3, views=(0, 1, 2), y0=52):
    hd = split.combine(F[fn], Hh[hn] if hn else BALD); n = key_fit.backfill(hd); r34.H['zz'] = hd
    fr = [round5.rgb(round5.fig('zz', o, i))[y0:y0+112, 40:152] for i in views]
    p = Image.fromarray(np.kron(np.concatenate(fr, 1), np.ones((k, k, 1), np.uint8)))
    ImageDraw.Draw(p).text((8, 6), f'face {fn} + hair {hn or "none"}', font=f1, fill=(240, 236, 226))
    print(fn, hn, hd['_gaps'], 'backfill', n, 'eyes', F[fn]['_eyes'][1]); return np.asarray(p)
if __name__ == '__main__':
    kid = lambda f: f[0] == 'k'
    A = [np.concatenate([cell(f, None, 'k1' if kid(f) else 'o2', y0=84 if kid(f) else 52), cell(f, 'hd', 'k1' if kid(f) else 'o2', y0=84 if kid(f) else 52)], 1) for f in FACES]
    Image.fromarray(np.concatenate(A, 0)).save('/tmp/faces8.png')
    Bm = [np.concatenate([cell('fa', h, 'o2'), cell('fe', h, 'o2')], 1) for h in HAIRS]
    Image.fromarray(np.concatenate(Bm, 0)).save('/tmp/hairs8.png')
