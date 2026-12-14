"""Drawn outfit sheets (Codex edits of body-guide-*.png, colour-coded families) -> recolourable body frames."""
import numpy as np, json, colorsys
from PIL import Image
import render, heads
S = heads.S
WW, WH, K, YTOP, Y0 = 48*S, 96*S, 8//S, 28*S, 128
META = {k: [(x*S, y*S) for x, y in v] for k, v in json.load(open('out/body-guide-meta.json')).items()}
import os
FAR = {k: np.kron(v, np.ones((S, S), np.uint8)) for k, v in np.load('out/body-guide-far.npz').items()} if os.path.exists('out/body-guide-far.npz') else {}
REF_L = {3: [50, 86, 122, 170], 4: [44, 76, 116, 170], 5: [52, 92, 128, 190], 6: [46, 84, 120, 180], 7: [70, 122, 160, 215], 8: [140, 186, 221, 248]}

def classify(rgb):
    """-> mat (1 skin,3 main,4 second,5 accent,6 leather,7 metal,8 white,9 dark), tone 0..3"""
    n = len(rgb); mat = np.zeros(n, int); tone = np.zeros(n, int)
    hsv = np.array([colorsys.rgb_to_hsv(*(c/255.)) for c in rgb]) if n else np.zeros((0, 3))
    h, s, v = hsv[:, 0]*360, hsv[:, 1], hsv[:, 2]; lum = rgb.mean(1)
    dark = (v < .22) | ((lum < 50) & (s < .4))
    grey = (s < .13) & ~dark
    skin = (h >= 10) & (h < 40) & (s < .72) & (s >= .13) & (v > .22)
    mat[:] = 3
    mat[(h >= 40) & (h < 75)] = 7
    mat[(h >= 14) & (h < 40) & ~skin] = 7                      # dark/saturated orange-yellow = metal shadow
    mat[(h >= 75) & (h < 160)] = 5
    mat[(h >= 160) & (h < 205)] = 6
    mat[(h >= 205) & (h < 275)] = 4
    mat[skin] = 1; mat[grey] = 8; mat[dark] = 9
    for m, ref in REF_L.items():
        k = mat == m
        tone[k] = np.argmin(np.abs(lum[k][:, None]-np.array(ref)[None]), 1)
    k = mat == 1
    if k.any():
        rel = lum[k]/np.median(lum[k]); tone[k] = np.where(rel > 1.1, 3, np.where(rel > .9, 2, np.where(rel > .72, 1, 0)))
    return mat, tone

def drift(img, guide, top=0):
    best = (1e18, 0, 0); g = ~heads.is_bg(guide); d = ~heads.is_bg(img)
    ys = slice(Y0+top, Y0+top+300)                      # bald head band (boots and heels change the feet)
    for dy in range(-16, 17, 2):
        for dx in range(-16, 17, 2):
            e = (np.roll(d, (-dy, -dx), (0, 1))[ys] ^ g[ys]).sum()
            if e < best[0]: best = (e, dx, dy)
    return best[1], best[2]

def load_sheet(path, name):
    """-> list of (mat, tone) per cell, 96x48 each"""
    img = np.array(Image.open(path).convert('RGB').resize((1536, 1024), Image.BOX)).astype(int)
    guide = np.array(Image.open(f'out/body-guide-{name}.png').convert('RGB')).astype(int)
    dx, dy = drift(img, guide, max(0, (META[name][0][1]-YTOP-34*S)*K)); img = np.roll(img, (-dy, -dx), (0, 1))
    out = []
    for i, (nx, ny) in enumerate(META[name]):
        cell = img[Y0:Y0+WH*K, i*WW*K:(i+1)*WW*K].reshape(WH, K, WW, K, 3).transpose(0, 2, 1, 3, 4).reshape(WH, WW, K*K, 3)
        fg = ~heads.is_bg(cell); filled = fg.mean(2) >= .5
        med = np.zeros((WH, WW, 3), int)
        for y, x in zip(*np.nonzero(filled)): med[y, x] = np.median(cell[y, x][fg[y, x]], 0)
        mat, tone = classify(med.reshape(-1, 3)); mat = mat.reshape(WH, WW); tone = tone.reshape(WH, WW)
        mat[~filled] = 0
        lum = med.mean(2)
        for _ in range(3):      # far-side skin drawn greyish: dull grey next to skin is skin in shadow
            sk = np.zeros(mat.shape, bool)
            for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): sk |= np.roll(mat == 1, (sy, sx), (0, 1))
            m = (mat == 8) & (lum < 160) & sk
            mat[m] = 1; tone[m] = 0
        far = FAR.get(f'{name}/{i}')
        if far is not None:
            for part, mats in ((1, (1, 3, 4)), (2, (1, 4, 6))):
                fm = far == part; g = fm.copy()
                for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): g |= np.roll(fm, (sy, sx), (0, 1))
                g &= np.isin(mat, mats)
                if g.sum() > 6 and tone[g].mean() > 1.15: tone[g] = np.maximum(tone[g]-1, np.where(mat[g] == 1, 1, 0))
        if name.startswith('kid'): tone[mat == 1] = np.maximum(tone[mat == 1], 1)      # no near-black skin on small hands
        yy = np.arange(WH)[:, None]*np.ones((1, WW), int)
        keep = (mat > 0) & (mat != 9) & ~((mat == 1) & (yy < ny-YTOP-S))     # drop the bald head
        nb = np.zeros_like(keep)
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): nb |= np.roll(keep, (sy, sx), (0, 1))
        keep |= (mat == 9) & nb
        mat[~keep] = 0
        out.append((mat, tone))
    return out, (dx, dy)

def colour_body(cell, pal):
    mat, tone = cell
    img = np.zeros((128*S, 96*S, 4), np.uint8); win = img[YTOP:YTOP+WH, 24*S:72*S]
    for m in (1, 3, 4, 5, 6, 7, 8):
        for t in range(4): win[(mat == m) & (tone == t)] = (*pal[m][t+1], 255)
    # dark lines take the outline colour of the commonest neighbouring material
    ys, xs = np.nonzero(mat == 9)
    for y, x in zip(ys, xs):
        c = {}
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            yy, xx = y+sy, x+sx
            if 0 <= yy < WH and 0 <= xx < WW and mat[yy, xx] not in (0, 9): c[mat[yy, xx]] = c.get(mat[yy, xx], 0)+1
        win[y, x] = (*(pal[max(c, key=c.get)][0] if c else (36, 22, 31)), 255)
    return img

def sway_head(h, s):
    # loose hair (hair + its outline, below the ear line, not touching skin) shears sideways: s px, tips 2s
    cls, tone = h
    if not s: return h
    sk = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): sk |= np.roll(np.isin(cls, (1, 10, 11, 12)), (sy, sx), (0, 1))
    hr = cls == 2; nh = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): nh |= np.roll(hr, (sy, sx), (0, 1))
    loose = (hr | ((cls == 9) & nh)) & ~((cls == 9) & sk)
    ys = np.nonzero(hr.any(1))[0]; bot = ys.max()
    c2, t2 = cls.copy(), tone.copy()
    for y in range(heads.AY-5*S, cls.shape[0]):
        k = s*S*(2 if y > bot-4*S and y > heads.AY-3*S else 1)
        m = loose[y]
        if not m.any(): continue
        c2[y][m] = 0
        xs = np.nonzero(m)[0]; xd = np.clip(xs+k, 0, cls.shape[1]-1)
        free = ~np.isin(c2[y][xd], (1, 10, 11, 12))
        c2[y][xd[free]] = cls[y][xs[free]]; t2[y][xd[free]] = tone[y][xs[free]]
    return c2, t2

def blink_head(h):
    # closed eyes: the lowest eye pixel of each column becomes a lash line, the rest skin
    from scipy import ndimage as ndi
    cls, tone = h[0].copy(), h[1].copy()
    lab, n = ndi.label(np.isin(cls, (10, 11)), structure=np.ones((3, 3)))
    for i in range(1, n+1):
        ys, xs = np.nonzero(lab == i)
        if len(ys) > 16*S*S: continue
        cls[lab == i] = 1; tone[lab == i] = 1
        yb = ys.max()
        for x in np.unique(xs): cls[yb-S+1:yb+1, x] = 9
    return cls, tone

def figure(cell, npx, head, d, pal, eye, sway=0, breath=0, blink=False):
    img = colour_body(cell, pal)
    if breath:                                   # chest and shoulders sink 1 px, the waist takes it up
        HIP = npx[1]+(16 if npx[1] < 75*S else 10)*S; img[S:HIP+S] = img[0:HIP].copy()
    hh = sway_head(head[d], sway)
    if blink: hh = blink_head(hh)
    hd = heads.colour_head(hh, pal, eye)
    y0, x0 = npx[1]-heads.AY+breath*S, npx[0]-heads.AX
    ys0, xs0 = max(0, -y0), max(0, -x0)
    sub = hd[ys0:min(heads.WH, 128*S-y0), xs0:min(heads.WW, 96*S-x0)]
    reg = img[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]]
    m = sub[..., 3] > 0; reg[m] = sub[m]
    return img
