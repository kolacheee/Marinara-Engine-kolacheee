"""Turn a Codex head drawing (edit of head-guide.png) into recolourable 48x64 head sprites per view,
and paste them on the 3D body frames at the projected neck pivot."""
import numpy as np, pickle
from PIL import Image
import render, model, sheet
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

def load_head(path):
    img = np.array(Image.open(path).convert('RGB').resize((1536, 1024), Image.BOX)).astype(int)
    dx, dy = drift(img)
    img = np.roll(img, (-dy, -dx), (0, 1))
    out = {}
    for i, v in enumerate(VIEWS):
        cell = img[Y0:Y0+WH*K, X0+i*WW*K:X0+(i+1)*WW*K].reshape(WH, K, WW, K, 3).transpose(0, 2, 1, 3, 4).reshape(WH, WW, K*K, 3)
        fg = ~is_bg(cell)
        filled = fg.mean(2) >= .5
        med = np.zeros((WH, WW, 3), int)
        for y, x in zip(*np.nonzero(filled)):
            med[y, x] = np.median(cell[y, x][fg[y, x]], 0)
        cls, tone = classify(med.reshape(-1, 3)); cls = cls.reshape(WH, WW); tone = tone.reshape(WH, WW)
        cls[~filled] = 0
        lum = med.mean(2); yy0 = np.arange(WH)[:, None]*np.ones((1, WW), int)
        face = (cls == 1) & (yy0 <= AY+S)
        if face.any():
            m0 = np.median(lum[face]); rel = lum/m0
            tone = np.where(cls == 1, np.where(rel > 1.1, 3, np.where(rel > .9, 2, np.where(rel > .72, 1, 0))), tone)
        cls[(cls == 12) & (yy0 > AY)] = 1
        # jaw line: per column the first dark run at or below the pivot row, under face skin. It is kept as an
        # outline and the cut between drawn head and body runs just below it (a flat cut loses the chin).
        cut = np.full(WW, AY+S); jaw = np.zeros(cls.shape, bool)
        if face.any() and v != 'back':
            for x in range(WW):
                for y in range(AY, AY+3*S+1):
                    if filled[y, x] and lum[y, x] < .62*m0 and cls[y-1, x] == 1 and cls[y, x] in (1, 9, 12):
                        y1 = y
                        while y1+1 < min(y+2*S, WH) and filled[y1+1, x] and lum[y1+1, x] < .62*m0: y1 += 1
                        jaw[y:y1+1, x] = True; cut[x] = y1; break
            cls[jaw] = 9
        CUT = cut[None, :]*np.ones((WH, 1), int)
        yy = np.arange(WH)[:, None]*np.ones((1, WW), int)
        # drop the mannequin's body: skin below the chin, then dark pixels not touching kept art
        keep = (cls > 0) & (cls != 9)
        keep &= ~((cls == 1) & (yy > CUT))
        nb = np.zeros_like(keep)
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            nb |= np.roll(keep, (sy, sx), (0, 1))
        hb = np.zeros_like(keep)
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            hb |= np.roll(keep & np.isin(cls, (2, 5)), (sy, sx), (0, 1))
        keep |= (cls == 9) & (hb | (nb & (yy <= AY+S)) | jaw)
        # outlines and deep hair shadow are several pixels thick at this resolution: grow through dark pixels,
        # but never along the mannequin's shoulders (dark next to dropped body skin, away from hair)
        def near(m, r):
            o = m.copy()
            for _ in range(r):
                p = o.copy()
                for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): o |= np.roll(p, (sy, sx), (0, 1))
            return o
        body = (cls == 1) & (yy > CUT)
        hairz = near(np.isin(cls, (2, 5)), 2*S)
        ok = (cls == 9) & ((yy <= CUT) | hairz | ~near(body, 2*S))
        for _ in range(3*S):
            g = np.zeros_like(keep)
            for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): g |= np.roll(keep, (sy, sx), (0, 1))
            keep |= g & ok
        cls[~keep] = 0
        if v != 'back' and S == 1: fix_eyes(cls, tone, v)
        out[v] = (cls, tone)
    return out, (dx, dy)

def colour_head(h, pal, eye):
    cls, tone = h
    img = np.zeros((WH, WW, 4), np.uint8)
    hairnb = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        hairnb |= np.roll(cls == 2, (sy, sx), (0, 1))
    def setc(m, c): img[m] = (*c, 255)
    for t in range(4):
        setc((cls == 1) & (tone == t), pal[1][t+1]); setc((cls == 2) & (tone == t), pal[2][t+1]); setc((cls == 5) & (tone == t), pal[5][t+1])
    setc((cls == 9) & hairnb, pal[2][0]); setc((cls == 9) & ~hairnb, (36, 22, 31))
    setc(cls == 10, (250, 247, 242))
    setc((cls == 11) & (tone == 1), eye); setc((cls == 11) & (tone == 0), render.mix(eye, (30, 22, 30), .45))
    setc(cls == 12, render.mix(pal[1][1], (150, 50, 60), .45))
    return img

_L = pickle.load(open('layers.pkl', 'rb'))
def nohead_bufs():
    b = _L['body']; cz = b['v'][b['f']].mean(1)[:, 2]
    hw = b['W'][:, model.BI['head']][b['f']].mean(1)
    return b['f'][~((cz > .768) & (hw > .5))]
NOHEAD_F = nohead_bufs()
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
