import numpy as np, round5, split, heads
from scipy import ndimage as ndi
r34 = round5.r34; G = split.guide_mask(); AX, AY = heads.AX, heads.AY
FACES = ('fa', 'fb', 'fc', 'fg', 'fe', 'fh', 'kc', 'kb')
F = {n: split.face(n) for n in FACES}
def facestats():
    g = G['front']; gr = np.nonzero(g.any(1))[0]; gc = np.nonzero(g.any(0))[0]
    print('guide front: top', gr.min()-AY, 'cols', gc.min()-AX, gc.max()-AX, 'width', gc.max()-gc.min()+1)
    for n in FACES:
        for v in ('front', 'side', 'back'):
            c = F[n][v][0] > 0; c[AY+2:] = False; gg = G[v].copy(); gg[AY+2:] = False
            rr = np.nonzero(c.any(1))[0]; cc = np.nonzero(c.any(0))[0]; g2 = ndi.binary_dilation(gg, np.ones((3, 3)), iterations=2)
            print(n, v, 'top', rr.min()-AY, 'cols', cc.min()-AX, cc.max()-AX, 'width', cc.max()-cc.min()+1, 'px outside guide+2', int((c & ~g2).sum()), 'guide px empty', int((gg & ~c).sum()))
def hairstats(Hh):
    for hn, h in Hh.items():
        out = [hn]
        hc = h['front'][0]; hm = hc > 0
        poke = gapn = eyes = 0
        for fn in FACES:
            fc = F[fn]['front'][0]; skin = (fc > 0) & ~hm
            # skull skin showing OUTSIDE the hair: on rows above the brow, skin with no hair further out on that side
            for y in range(AY-40, AY-18):
                xs = np.nonzero(hm[y])[0]
                if len(xs) == 0: poke += int(skin[y].sum()); continue
                poke += int(skin[y, :xs.min()].sum()+skin[y, xs.max()+1:].sum())
            # see-through gaps between face and hair on a row (above the jaw)
            occ = hm | (fc > 0)
            for y in range(AY-36, AY+2):
                xs = np.nonzero(occ[y])[0]
                if len(xs): gapn += int((~occ[y, xs.min():xs.max()+1]).sum())
            eyes += int((hm & np.isin(fc, (10, 11))).sum())
        out += ['skull outside hair', poke//8, 'gaps', gapn//8, 'eye px covered', eyes//8]
        print(*out)
if __name__ == '__main__':
    facestats()
    Hh = {n: split.hair(n) for n in ('ha', 'hb', 'hc', 'hd', 'he', 'hf', 'hg', 'hh', 'hi', 'hj', 'hk', 'hl', 'hm')}
    for n in ('t5', 'n7', 'n3', 'n6', 'c4'): Hh[n] = split.hair_of(r34.H[n], n)
    hairstats(Hh)
