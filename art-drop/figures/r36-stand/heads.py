"""Turn a Codex head drawing (edit of head-guide.png) into recolourable 48x64 head sprites per view,
and paste them on the 3D body frames at the projected neck pivot."""
import numpy as np, pickle
from scipy import ndimage as ndi
from PIL import Image
import render, model, sheet, lattice
from render import ramp
S = 2          # art kept at double resolution and rendered down in the game (faces lose their charm at 1x)
WW, WH, AX, AY, K, X0, Y0 = 48*S, 64*S, 24*S, 44*S, 10//S, 48, 192
VIEWS = ('front', 'side', 'back')
GUIDE = np.array(Image.open('out/head-guide.png').convert('RGB')).astype(int)
SKIN_REF = np.array(ramp('#dfa878', .95))          # outline,t0..t3
GREYS = np.array([[58, 58, 64], [110, 110, 120], [164, 164, 174], [216, 216, 224]])
def is_bg(a): return (a[..., 0] > 170) & (a[..., 1] < 110) & (a[..., 2] > 170)

def drift(img):
    """image-pixel shift of the drawn mannequin vs the guide, from the shoulder band"""
    best = (1e18, 0, 0)
    ys = slice(Y0+470, Y0+640)
    g = ~is_bg(GUIDE[ys]); d = ~is_bg(img)
    for dy in range(-16, 17, 2):
        for dx in range(-16, 17, 2):
            e = (np.roll(d, (-dy, -dx), (0, 1))[ys] ^ g).sum()
            if e < best[0]: best = (e, dx, dy)
    return best[1], best[2]

def classify(rgb):
    """rgb (N,3) -> (cls, tone). cls: 1 skin 2 hair 5 accessory 9 dark 10 white 11 iris 12 lip"""
    r, g, b = rgb[:, 0], rgb[:, 1], rgb[:, 2]
    mx = rgb.max(1); mn = rgb.min(1); sat = (mx-mn)/np.maximum(mx, 1); lum = rgb.mean(1)
    cls = np.full(len(rgb), 2); tone = np.zeros(len(rgb), int)
    dark = lum < 52
    white = (lum > 232) & (sat < .08)
    green = (g > r*1.25) & (g > b*1.15) & (sat > .3)
    blue = (b > r*1.3) & (b > g*1.1) & (sat > .3)
    warm = (r > b*1.18) & (r >= g) & (sat > .16)
    lip = warm & (g < r*.62) & (lum < 150)
    cls[warm] = 1; cls[lip] = 12; cls[green] = 11; cls[blue] = 5; cls[white] = 10; cls[dark] = 9
    sk = cls == 1
    tone[sk] = np.clip(np.argmin(((rgb[sk][:, None, :]-SKIN_REF[None, 1:, :])**2).sum(2), 1), 0, 3)
    hr = cls == 2
    tone[hr] = np.argmin(np.abs(lum[hr][:, None]-GREYS.mean(1)[None]), 1)
    tone[cls == 5] = np.digitize(lum[cls == 5], (70, 120))+1
    tone[cls == 11] = (lum[cls == 11] > 95).astype(int)
    return cls, tone

def fix_eyes(cls, tone, v):
    """Redraw each eye so both look straight ahead: the whole eye is iris (darker top row under the lash)
    with one white glint in the same corner of both eyes. Drawn eyes with a 1 px iris beside 2 px of white
    read as cross-eyed at this size."""
    from scipy import ndimage as ndi
    lab, n = ndi.label(np.isin(cls, (10, 11)), structure=np.ones((3, 3)))
    for i in range(1, n+1):
        ys, xs = np.nonzero(lab == i)
        if len(ys) > 16 or ys.max() > AY: continue
        y0, x0, x1 = ys.min(), xs.min(), xs.max()
        cls[lab == i] = 11
        tone[lab == i] = np.where(ys == y0, 0, 1) if ys.max() > y0 else 1
        gx = x0 if v == 'front' else x1
        gy = y0 if (lab[y0, gx] == i) else ys[xs == gx].min() if (xs == gx).any() else y0
        cls[gy, gx] = 10

_GC = {}; DEBUG = '@'; LOST = {}; PHASE = {}
def guide_cells(gpath):
    if gpath not in _GC:
        g = np.array(Image.open(gpath).convert('RGB')).astype(int); o = {}
        for i, v in enumerate(VIEWS):
            cell = g[Y0:Y0+WH*K, X0+i*WW*K:X0+(i+1)*WW*K].reshape(WH, K, WW, K, 3).transpose(0, 2, 1, 3, 4).reshape(WH, WW, K*K, 3)
            fg = ~is_bg(cell); f = fg.mean(2) >= .5; m = np.zeros((WH, WW, 3), int)
            for y, x in zip(*np.nonzero(f)): m[y, x] = np.median(cell[y, x][fg[y, x]], 0)
            o[v] = (m, f)
        _GC[gpath] = o
    return _GC[gpath]

def load_head(path, gpath='out/head-guide.png'):
    img = np.array(Image.open(path).convert('RGB').resize((1536, 1024), Image.BOX)).astype(int)
    dx, dy = drift(img)
    img = np.roll(img, (-dy, -dx), (0, 1))
    out = {}
    for i, v in enumerate(VIEWS):
        # read the drawing on its own pixel grid (see lattice.py), anchored on the neck pivot
        med, filled, _ = lattice.sample(img, is_bg, X0+i*WW*K, Y0, WW*K, WH*K, K, (X0+i*WW*K+AX*K+K//2, Y0+AY*K+K//2), (WH, WW), (AX, AY))
        cls, tone = classify(med.reshape(-1, 3)); cls = cls.reshape(WH, WW); tone = tone.reshape(WH, WW)
        cls[~filled] = 0
        lum = med.mean(2); yy0 = np.arange(WH)[:, None]*np.ones((1, WW), int)
        face = (cls == 1) & (yy0 <= AY+S)
        if face.any():
            m0 = np.median(lum[face]); rel = lum/m0
            tone = np.where(cls == 1, np.where(rel > 1.1, 3, np.where(rel > .9, 2, np.where(rel > .72, 1, 0))), tone)
        cls[(cls == 12) & (yy0 > AY)] = 1
        # a pale grey pixel wedged between eye white and iris is eye white, not hair
        nbw = np.zeros(cls.shape, bool); nbi = np.zeros(cls.shape, bool)
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            nbw |= np.roll(cls == 10, (sy, sx), (0, 1)); nbi |= np.roll(cls == 11, (sy, sx), (0, 1))
        cls[(cls == 2) & nbw & nbi & (lum > 170)] = 10
        # The drawing is an edit of the guide, so the mannequin's body is whatever still matches the guide below
        # the neck pivot and hangs together with the bottom of the cell. Everything else is drawn head and stays,
        # pixel for pixel (cutting by rows or by outline rules lost chins, jaw corners, ears and hair tips).
        gm, gf = guide_cells(gpath)[v]
        dmin = np.full((WH, WW), 999)
        for sy in (-2, -1, 0, 1, 2):
            for sx in (-2, -1, 0, 1, 2):
                dmin = np.minimum(dmin, np.where(np.roll(gf, (sy, sx), (0, 1)), np.abs(med-np.roll(gm, (sy, sx), (0, 1))).sum(2), 999))
        same = filled & (dmin < 60); same[:AY] = False
        # the drawn jaw line (first dark run under face skin, per column) shields the chin above it, also where
        # the chin sits lower than the guide's; columns between found jaw columns take the interpolated row
        if face.any() and v != 'back':
            cut = {}
            for x in range(WW):
                for y in range(AY, AY+5*S+1):
                    if filled[y, x] and lum[y, x] < .62*m0 and cls[y-1, x] == 1 and cls[y, x] in (1, 9, 12):
                        y1 = y
                        while y1+1 < min(y+2*S, WH) and filled[y1+1, x] and lum[y1+1, x] < .62*m0: y1 += 1
                        cut[x] = y1; break
            if cut:
                xs = sorted(cut); med_c = np.median([cut[x] for x in xs])
                xs = [x for x in xs if abs(cut[x]-med_c) <= S+1]
                fx = [x for x in range(WW) if (cls[AY-S:AY+1, x] == 1).any() or xs[0] <= x <= xs[-1]]
                for x in fx:      # np.interp holds the end values for face columns outside the found range
                    same[:int(round(np.interp(x, xs, [cut[q] for q in xs])))+1, x] = False
                if path.endswith(DEBUG): print(v, 'jaw', {x: cut[x] for x in xs}, 'face cols', fx[0], fx[-1])
        # no squeezing through 1-2 px gaps in an outline
        core = ndi.binary_erosion(same, np.ones((3, 3)))
        lab, _n = ndi.label(core)
        bot = np.unique(lab[-3]); body = np.isin(lab, bot[bot > 0])
        body = ndi.binary_dilation(body, np.ones((3, 3)), iterations=2, mask=same)
        keep = filled & ~body
        # leftovers of the body edge: anything not joined to the head, and below the pivot thin skin/outline
        # crumbs that hang on by a thread (opened away unless they are hair or accessory)
        lab, _n = ndi.label(keep, structure=np.ones((3, 3)))
        if _n > 1:
            sz = ndi.sum(keep, lab, range(1, _n+1)); keep = lab == 1+int(np.argmax(sz))
        jawrow = np.full(WW, AY+S)
        if face.any() and v != 'back' and cut:
            for x in fx: jawrow[x] = int(round(np.interp(x, xs, [cut[q] for q in xs])))
        hair = keep & np.isin(cls, (2, 5))
        # below the jaw line the body supplies the neck: only hair, hair outlines and things hanging clear of
        # the mannequin (earrings) stay. Drawn throat shading there only made seams against the body's neck.
        low = keep & (np.arange(WH)[:, None] > jawrow[None, :]) & ~hair & gf
        crumbs = low & ~(ndi.binary_dilation(hair, np.ones((3, 3)), iterations=2) & (cls == 9))
        crumbs |= keep & np.isin(cls, (1, 12)) & (np.arange(WH)[:, None] > jawrow[None, :]+S)     # neck skin drawn clear of the guide
        # skin below the pivot must hang straight down from the face; a patch under hair is a bit of drawn neck
        # or shoulder and reads as a stray skin fleck
        fc = np.isin(cls, (1, 12, 10, 11)) & keep
        for y in range(AY+1, WH):
            bad = fc[y] & ~fc[y-1]
            fc[y] &= ~bad; crumbs[y] |= bad & np.isin(cls[y], (1, 12))
        keep &= ~crumbs
        lab, _n = ndi.label(keep, structure=np.ones((3, 3)))
        if _n > 1:
            sz = ndi.sum(keep, lab, range(1, _n+1)); keep = lab == 1+int(np.argmax(sz))
        LOST[(path, v)] = filled & ~keep & ~body
        cls[~keep] = 0
        if v != 'back' and S == 1: fix_eyes(cls, tone, v)
        out[v] = (cls, tone)
    return out, (dx, dy)

HORN = render.ramp('#d8cbb0')      # horns / tusks (class 13): bone ivory unless the palette gives one
def colour_head(h, pal, eye):
    cls, tone = h
    img = np.zeros((cls.shape[0], WW, 4), np.uint8)
    hairnb = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        hairnb |= np.roll(cls == 2, (sy, sx), (0, 1))
    def setc(m, c): img[m] = (*c, 255)
    for t in range(4):
        setc((cls == 1) & (tone == t), pal[1][t+1]); setc((cls == 2) & (tone == t), pal[2][t+1]); setc((cls == 5) & (tone == t), pal[5][t+1]); setc((cls == 13) & (tone == t), pal.get(13, HORN)[t+1])
    hornb = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): hornb |= np.roll(cls == 13, (sy, sx), (0, 1))
    setc((cls == 9) & hairnb, pal[2][0]); setc((cls == 9) & ~hairnb, (36, 22, 31))
    setc((cls == 9) & hornb & ~hairnb, pal.get(13, HORN)[0])
    setc(cls == 10, (250, 247, 242))
    setc((cls == 11) & (tone == 1), eye); setc((cls == 11) & (tone == 0), render.mix(eye, (30, 22, 30), .3))
    setc(cls == 12, render.mix(pal[1][1], (150, 50, 60), .45))
    return img

import os
_L = pickle.load(open('layers.pkl', 'rb')) if os.path.exists('layers.pkl') else None
def nohead_bufs():
    b = _L['body']; cz = b['v'][b['f']].mean(1)[:, 2]
    hw = b['W'][:, model.BI['head']][b['f']].mean(1)
    return b['f'][~((cz > .768) & (hw > .5))]
NOHEAD_F = nohead_bufs() if _L else None
_cache = {}
def body_frame(pose, pname, d, outfit, pal):
    key = (pname, d, outfit)
    if key not in _cache:
        G = model.fk(pose); cam = render.camera(d); bufs = []
        b = _L['body']; f = NOHEAD_F
        fm = b['fm'][np.isin(np.arange(len(b['f'])), np.nonzero(~((b['v'][b['f']].mean(1)[:, 2] > .768) & (b['W'][:, model.BI['head']][b['f']].mean(1) > .5)))[0])]
        bufs.append(render.render_layer(model.skin(b['v'], b['W'], G), f, fm, cam))
        o = _L[outfit]; bufs.append(render.render_layer(model.skin(o['v'], o['W'], G), o['f'], o['fm'], cam))
        code, pd, pn = render.downsample(*render.composite(bufs))
        code = render.mode_fix(render.clean_mask(code), code > 0)
        tone, line = render.shade(code, pd, pn, d)
        nx, ny, _ = render.project((G[model.BI['head']]@np.array([*model.PIVOT['head'], 1.]))[:3], cam)
        _cache[key] = (code, tone, line, int(round(nx)), int(round(ny)))
    code, tone, line, nx, ny = _cache[key]
    pm = (code & 15).astype(np.uint8)
    return render.colourise(pm, tone, line, render.outline(pm), pal), nx, ny

def figure(head, pose, pname, d, outfit, pal, eye):
    img, nx, ny = body_frame(pose, pname, d, outfit, pal)
    hd = colour_head(head[d], pal, eye)
    y0, x0 = ny-AY, nx-AX
    ys0, xs0 = max(0, -y0), max(0, -x0)
    sub = hd[ys0:min(WH, 128-y0), xs0:min(WW, 96-x0)]
    reg = img[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]]
    m = sub[..., 3] > 0; reg[m] = sub[m]
    return img

def is_key(a):
    """the key-colour mannequin (flat yellow/olive): 'not drawn', removed exactly, no guessing"""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return (b < .42*g) & (g > .68*r) & (g < 1.1*r) & (r > 80)

WHK = 160      # key heads: taller window, long hair runs past the old 128 rows (n3 tails were clipped)
def is_key_strict(a):
    """bald face sheets: tan skin shadow sits close to the loose key test, so only the saturated yellow/olive counts"""
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return (b < .25*g) & (g > .68*r) & (g < 1.1*r) & (r > 80)
def load_head_key(path, WH=None, key=None, parts=False):
    WH = WH or WHK; key = key or is_key
    """Head drawn on the key-colour guide (r37): everything that is neither backdrop nor key colour is the head."""
    img = np.array(Image.open(path).convert('RGB').resize((1536, 1024), Image.BOX)).astype(int)
    out = {}
    nb = lambda a: is_bg(a) | key(a)
    for i, v in enumerate(VIEWS):
        med, filled, _ = lattice.sample(img, nb, X0+i*WW*K, Y0, WW*K, WH*K, K, (X0+i*WW*K+AX*K+K//2, Y0+AY*K+K//2), (WH, WW), (AX, AY))
        cls, tone = classify(med.reshape(-1, 3)); cls = cls.reshape(WH, WW); tone = tone.reshape(WH, WW)
        cls[~filled] = 0
        lum = med.mean(2); face = (cls == 1) & (np.arange(WH)[:, None] <= AY+S)
        if face.any():
            m0 = np.median(lum[face]); rel = lum/m0
            tone = np.where(cls == 1, np.where(rel > 1.1, 3, np.where(rel > .9, 2, np.where(rel > .72, 1, 0))), tone)
        lab, n = ndi.label(cls > 0, structure=np.ones((3, 3)))
        if n > 1:
            sz = ndi.sum(cls > 0, lab, range(1, n+1))
            if parts: cls[np.isin(lab, [j+1 for j in range(n) if sz[j] < 6])] = 0     # ornaments come in pairs: keep every real piece
            else: cls[lab != 1+int(np.argmax(sz))] = 0
        out[v] = (cls, tone)
    return out
