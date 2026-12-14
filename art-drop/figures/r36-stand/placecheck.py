"""Hair placement check, every hair x every face: does the hair's lower edge over the forehead reach the face's brows,
is the hair centred on the head in the front view, and does the hair touch the forehead in the side view (no float)."""
import numpy as np, sys
from scipy import ndimage as ndi
import heads, split
AX, AY = heads.AX, heads.AY
FA = ['fa', 'fb', 'fc', 'fg', 'fe', 'fh', 'kc', 'kb']
HA = ['ha', 'hb', 'hc', 'hd', 'he', 'hf', 'hg', 'hh', 'hi', 'hj', 'hk', 'hl', 'hm']
def brows(f, v):
    c = f[v][0]; inner = ndi.binary_erosion(c > 0, np.ones((3, 3)), iterations=2)
    b = ((c == 2) | (c == 9)) & inner; b[:AY-30] = False; b[AY-9:] = False
    # brows: hair-grey / dark marks above the eyes, inside the face
    e = np.isin(c, (10, 11)); er = np.nonzero(e.any(1))[0]
    if len(er): b[er.min()-1:] = False
    return b
def hair_low(h, v, xs):
    hc = h[v][0] > 0; out = {}
    for x in xs:
        r = np.nonzero(hc[AY-34:AY-6, x])[0]
        # lowest hair pixel that is connected down from the top of the head in that column
        out[x] = (AY-34+r.max()-AY) if len(r) else None
    return out
def symmetry(h):
    hc = h['front'][0] > 0; hc[AY+2:] = False
    m = hc[:, ::-1]; sh = AX*2+1-hc.shape[1]          # mirror about column AX (+.5)
    mm = np.roll(m, sh, 1); best = max(range(-4, 5), key=lambda d: (np.roll(mm, d, 1) & hc).sum())
    return best/2, (mm & hc).sum()/max(1, hc.sum())     # centre offset in grid px (2 = 1 art px), overlap
if __name__ == '__main__':
    F = {n: split.face(n) for n in FA}; H = {n: split.hair(n) for n in HA}
    print('face brow top rows (front, side):', {n: tuple(int(np.nonzero(brows(F[n], v).any(1))[0].min()-AY) if brows(F[n], v).any() else None for v in ('front', 'side')) for n in FA})
    for hn in HA:
        off, ov = symmetry(H[hn]); row = []
        for fn in FA:
            n = 0
            for v in ('front', 'side'):
                b = brows(F[fn], v); hc = H[hn][v][0] > 0
                n += int((ndi.binary_dilation(b, np.ones((3, 3))) & hc).sum())
            row.append(f'{fn}:{n}')
        print(hn, 'centre off %.1f art px' % (off/2), 'brow px touched', ' '.join(row))
