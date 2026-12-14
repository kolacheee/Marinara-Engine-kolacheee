"""Fit grid-native heads (astra63-codex/r26-heads: palette-indexed layers drawn at final size) on the r36 bodies."""
import numpy as np, r34, heads, bodies, render
from PIL import Image
HD = '/tmp/r26h/heads'
VN = ('front', 'side', 'back')
def lay(hid, v, part): return np.array(Image.open(f'{HD}/{hid}/{v}/{part}.png'))
def colour(idx, pal, eye):
    out = np.zeros(idx.shape+(4,), np.uint8)
    def put(s, c): out[idx == s] = (*c, 255)
    put(1, (32, 20, 34))
    for t in range(4): put(2+t, pal[1][t+1]); put(6+t, pal[2][t+1])
    put(10, render.mix(eye, (30, 22, 30), .45)); put(11, eye)
    for t, c in enumerate(((176, 160, 150), (226, 216, 204), (250, 247, 242))): put(12+t, c)
    for t in range(3): put(15+t, pal[5][t+2])
    return out
def paste(img, sub, x0, y0, rows=None):
    for y in range(sub.shape[0]):
        if rows is not None and not rows(y): continue
        Y = y+y0
        if not 0 <= Y < img.shape[0]: continue
        xs = np.nonzero(sub[y, :, 3])[0]; xs = xs[(xs+x0 >= 0) & (xs+x0 < img.shape[1])]
        img[Y, xs+x0] = sub[y, xs]
def get(c, hid, s, i, blink=False):
    k = r34.CH[c]; st = r34.stand(c) if s == 'stand' else s
    d = r34.VIEW[st][i]
    hn = k['head']; sv = r34.H[hn]
    r34.H[hn] = {q: (np.zeros_like(x[0]), x[1]) for q, x in sv.items()}
    body = r34.get(c, st, i); r34.H[hn] = sv
    x, y = bodies.META[('kid-' if k['o'][0] == 'k' else '')+st][i]
    # collar row under the pivot: first outfit (non-skin, non-line) pixel in the neck columns
    bm, _ = r34.B[(k['o'], st)][i]; cxc, pr = x-24*bodies.S, y-bodies.YTOP
    col = 99
    for r in range(pr, pr+14):
        if (~np.isin(bm[r, cxc-3:cxc+4], (0, 1, 9))).any(): col = r-pr; break
    drop = int(np.clip(col-6, 0, 8)) if col < 99 else 0        # a child's collar sits lower: seat the head on it
    x0, y0 = x-48, y-88+drop
    img = np.zeros_like(body)
    paste(img, colour(lay(hid, d, 'hair_rear'), k['p'], k['eye']), x0, y0)
    face = colour(lay(hid, d, 'face'), k['p'], k['eye'])
    ey = colour(lay(hid, d, 'eyes_blink' if blink else 'eyes'), k['p'], k['eye'])
    m = ey[..., 3] > 0; face[m] = ey[m]
    paste(img, face, x0, y0)                                    # whole face with its own neck stub
    # the body goes over it, minus its own bare neck: the head's stub is the neck, so there is no seam
    bd = body.copy(); fa = np.zeros(body.shape[:2], bool)
    ys, xs = np.nonzero(face[..., 3]); ok = (ys+y0 < 256) & (xs+x0 >= 0) & (xs+x0 < 192); fa[ys[ok]+y0, xs[ok]+x0] = True
    full = np.zeros((256, 192), int); full[bodies.YTOP:bodies.YTOP+bm.shape[0], 24*bodies.S:24*bodies.S+bm.shape[1]] = bm
    bare = np.isin(full, (1, 9)); rows = np.arange(256)[:, None]
    neck = bare & (rows < y+drop+13) & (np.abs(np.arange(192)[None, :]-x) <= 7)
    # only bare pixels joined to the neck column, not outfit outlines: flood from the pivot column through bare
    from scipy import ndimage as ndi
    lab, n = ndi.label(neck)
    seeds = np.unique(lab[y-6:y+drop+10, x-2:x+3]); seeds = seeds[seeds > 0]
    neck = np.isin(lab, seeds)
    # keep outfit outlines: a dark pixel touching outfit colour stays
    outfit = (full > 0) & ~np.isin(full, (1, 9))
    neck &= ~((full == 9) & ndi.binary_dilation(outfit, np.ones((3, 3))))
    bd[neck & fa] = 0
    bd[neck & ~fa & (rows < y+drop+2)] = 0
    m = bd[..., 3] > 0; img[m] = bd[m]
    # where the stub's bottom ink line lands on bare chest skin (open collar), blend it into skin
    ink = np.all(img[..., :3] == (32, 20, 34), -1) & fa & (rows >= y0+98)
    below = np.roll(full == 1, -1, 0) & ~neck
    sk = ink & np.roll(bd[..., 3] > 0, -1, 0) & np.roll(full == 1, -1, 0)
    img[sk] = (*k['p'][1][2], 255)
    paste(img, colour(lay(hid, d, 'hair_front'), k['p'], k['eye']), x0, y0)
    return img
MAP = dict(a='silas', b='rhea', c='oren', d='silas', g='ines', h='bram', i='nell', j='pip', k='tess')
if __name__ == '__main__':
    import faces
    BG = (58, 66, 84)
    def cell(f, y0, z, w=112, h=110, x0=40):
        a = np.zeros(f.shape[:2]+(3,), np.uint8); a[:] = BG; m = f[..., 3] > 0; a[m] = f[m][:, :3]
        a = a[y0:y0+h, x0:x0+w]; return np.array(Image.fromarray(a).resize((w*z, h*z), Image.NEAREST))
    spec = [(c, 40) for c in 'abcd']+[('g', 40), ('h', 40), ('i', 40), ('j', 84)]
    R = '/mnt/project-files/figures/review/r36/'
    cs = [cell(get(c, MAP[c], 'stand', 0), y0, 4) for c, y0 in spec]
    Image.fromarray(np.concatenate([np.concatenate(cs[:4], 1), np.concatenate(cs[4:], 1)], 0)).save(R+'faces-zoom-gridnative.png')
    spec2 = [(c, 40) for c in 'abcghi']+[('j', 84), ('k', 84)]
    cs = [cell(get(c, MAP[c], 'stand', v), y0, 3) for c, y0 in spec2 for v in (1, 2)]
    rows = [np.concatenate(cs[i:i+6], 1) for i in (0, 6)]
    Image.fromarray(np.concatenate(rows, 0)).save(R+'faces-side-back-gridnative.png')
    # full figures: ours (cut-out heads) above, grid-native below, at 3x
    def full(f, z=3):
        a = np.zeros(f.shape[:2]+(3,), np.uint8); a[:] = BG; m = f[..., 3] > 0; a[m] = f[m][:, :3]
        a = a[30:256, 30:162]; return np.array(Image.fromarray(a).resize((a.shape[1]*z, a.shape[0]*z), Image.NEAREST))
    top = np.concatenate([full(r34.get(c, r34.stand(c), 0)) for c in 'abcghij'], 1)
    bot = np.concatenate([full(get(c, MAP[c], 'stand', 0)) for c in 'abcghij'], 1)
    Image.fromarray(np.concatenate([top, bot], 0)).save(R+'figures-ours-vs-gridnative.png')
