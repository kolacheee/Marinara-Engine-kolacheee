# Pixel ground textures for the 3D overworld: 128x128 tileable layers, 16 texels per world unit (a map cell is 4 units).
# Written as one tall atlas (layers stacked) + layers.json naming each layer, so the terrain shader can sample a texture array.
import json, sys, math
import numpy as np
from PIL import Image
OUT = sys.argv[1]
N = 128

def vnoise(seed, G, n=N):
    r = np.random.RandomState(seed); g = r.rand(G, G)
    xs = np.arange(n) / n * G; i0 = np.floor(xs).astype(int); f = xs - i0; f = f * f * (3 - 2 * f); i1 = (i0 + 1) % G; i0 %= G
    a = g[np.ix_(i0, i0)] * (1 - f)[None, :] + g[np.ix_(i0, i1)] * f[None, :]
    b = g[np.ix_(i1, i0)] * (1 - f)[None, :] + g[np.ix_(i1, i1)] * f[None, :]
    return a * (1 - f)[:, None] + b * f[:, None]
def fbm(seed, Gs=(4, 8, 16, 32), ws=(.5, .25, .15, .1)):
    return sum(w * vnoise(seed + k * 31, G) for k, (G, w) in enumerate(zip(Gs, ws))) / sum(ws)
def hsv_ramp(base, n=7, hue_shift=8, step=.12):
    # hue-shifted ramp: darker steps cooler (toward blue), lighter steps warmer (toward yellow)
    import colorsys
    r, g, b = [c / 255 for c in base]; h, s, v = colorsys.rgb_to_hsv(r, g, b); out = []
    for i in range(n):
        t = i - n // 2
        hh = (h + (-hue_shift if t > 0 else hue_shift) * abs(t) / 360 * (1 if h < .5 or h > .9 else -1)) % 1
        vv = min(1, max(0, v * (1 + step * t))); ss = min(1, max(0, s * (1 - .05 * t)))
        out.append(tuple(int(c * 255) for c in colorsys.hsv_to_rgb(hh, ss, vv)))
    return np.array(out, dtype=np.uint8)
def quant(v, R, bands):
    # value field -> ramp index by thresholds
    idx = np.zeros(v.shape, int)
    for t, k in bands: idx[v > t] = k
    return R[idx]
def put(im, x, y, c):
    im[y % N, x % N] = c

LAYERS = []
def layer(name, im):
    LAYERS.append((name, np.asarray(im, dtype=np.uint8)[:, :, :3].copy()))

def grassy(seed, base, flowers=(), tufts=260, dry=None, heather=0, stones=0):
    R = hsv_ramp(base, 7, step=.09)
    v = fbm(seed, (8, 16, 32), (.5, .3, .2)) + .05 * np.random.RandomState(seed).rand(N, N)
    im = quant(v, R, [(0, 2), (.45, 3), (.66, 4)])
    r = np.random.RandomState(seed + 1)
    for _ in range(tufts):  # blade clusters: a lit blade over a dark root
        x, y = r.randint(N), r.randint(N); L = r.randint(2, 4)
        for i in range(L): put(im, x, y - i, R[5] if i else R[4])
        put(im, x + 1, y - 1, R[5]); put(im, x, y + 1, R[1]); put(im, x + 1, y, R[1])
    for _ in range(tufts // 2):
        x, y = r.randint(N), r.randint(N); put(im, x, y, R[1]); put(im, x + 1, y, R[1])
    if dry is not None:
        D = hsv_ramp(dry, 5)
        for _ in range(tufts // 3):
            x, y = r.randint(N), r.randint(N)
            for i in range(r.randint(2, 4)): put(im, x + (i % 2), y - i, D[3 if i else 2])
    if heather:
        Hh = hsv_ramp((128, 84, 130), 5); hv = vnoise(seed + 9, 8)
        for _ in range(heather):
            x, y = r.randint(N), r.randint(N)
            if hv[y, x] > .55: put(im, x, y, Hh[r.choice([1, 2, 3])]); put(im, x + 1, y, Hh[2])
    for _ in range(stones):
        x, y = r.randint(N), r.randint(N); S = hsv_ramp((150, 146, 138), 5)
        put(im, x, y, S[3]); put(im, x + 1, y, S[2]); put(im, x, y + 1, S[1]); put(im, x + 1, y + 1, S[0])
    for c, n in flowers:
        for _ in range(n):
            x, y = r.randint(N), r.randint(N); put(im, x, y, c); put(im, x, y + 1, R[1])
    return im

def floor_litter(seed, base, litter, n=500, moss=None):
    R = hsv_ramp(base, 7); v = fbm(seed)
    im = quant(v, R, [(0, 1), (.4, 2), (.55, 3)])
    r = np.random.RandomState(seed + 1); L = [hsv_ramp(c, 5) for c in litter]
    for _ in range(n):
        x, y = r.randint(N), r.randint(N); P = L[r.randint(len(L))]
        put(im, x, y, P[3]); put(im, x + 1, y, P[2]); put(im, x, y + 1, P[1])
    if moss is not None:
        M = hsv_ramp(moss, 5); mv = vnoise(seed + 5, 8)
        m = mv > .7; im[m] = M[1]; im[(mv > .78)] = M[2]
    return im

def sand(seed, base, ripples=True):
    R = hsv_ramp(base, 7, step=.07); v = fbm(seed)
    im = quant(v, R, [(0, 2), (.45, 3), (.6, 4)])
    if ripples:
        yy, xx = np.mgrid[0:N, 0:N]
        w = np.sin((yy + 4 * np.sin(xx / N * 2 * math.pi * 2) + vnoise(seed + 3, 4) * 14) / N * 2 * math.pi * 8)
        br = vnoise(seed + 4, 8) > .45
        im[(w > .9) & br] = R[5]; im[(w < -.86) & br] = R[1]
    r = np.random.RandomState(seed)
    for _ in range(120): put(im, r.randint(N), r.randint(N), R[r.choice([1, 5])])
    return im

def snow(seed):
    # wind-packed snow: broad drifts in five cool steps, wind ripples (a lit crest over a blue shadow) running across
    # them, a few sparkle texels; darker and bluer than before so it keeps its form under a bright sun
    R = np.array([(150, 166, 198), (174, 188, 216), (198, 208, 230), (220, 228, 242), (242, 246, 252)], np.uint8)
    v = fbm(seed); im = quant(v, R, [(0, 1), (.36, 2), (.52, 3), (.68, 4)])
    r = np.random.RandomState(seed)
    for _ in range(46):                                            # ripples: gently curving lines, crest then shadow
        x, y, w = r.randint(N), r.randint(N), r.randint(8, 22); s = r.uniform(-.25, .25)
        for i in range(w):
            yy = int(y + s * i + np.sin(i * .5) * .8)
            put(im, x + i, yy, R[4]); put(im, x + i, yy + 1, R[1]); 
            if i % 4 == 0: put(im, x + i, yy + 2, R[2])
    for _ in range(40): put(im, r.randint(N), r.randint(N), (255, 255, 255))   # sparkle
    return im

def rock(seed, base):
    R = hsv_ramp(base, 7, hue_shift=10, step=.13)
    v = fbm(seed, (4, 8, 16), (.5, .3, .2)); im = quant(v, R, [(0, 2), (.45, 3), (.6, 4)])
    r = np.random.RandomState(seed)
    # strata: slanted lines, dark crack with lit lip above
    for k in range(6):
        y0 = r.randint(N); s = r.uniform(-.15, .15); x = r.randint(N); L = r.randint(12, 34)
        for i in range(L):
            yy = int(y0 + s * i); put(im, x + i, yy, R[0]); put(im, x + i, yy - 1, R[5])
    # blocky facets: lit top-left edges
    for _ in range(40):
        x, y, w, h = r.randint(N), r.randint(N), r.randint(4, 10), r.randint(3, 8)
        for i in range(w): put(im, x + i, y, R[5])
        for j in range(h): put(im, x, y + j, R[4]); put(im, x + w, y + j, R[1])
    return im

def gravel(seed, base, size=(2, 3), n=900):
    R = hsv_ramp(base, 7, step=.1); v = fbm(seed); im = quant(v, R, [(0, 1), (.5, 2)])
    r = np.random.RandomState(seed)
    for _ in range(n):
        x, y, s = r.randint(N), r.randint(N), r.randint(*size)
        k = r.choice([3, 3, 4, 4, 5])
        for j in range(s):
            for i in range(s): put(im, x + i, y + j, R[k])
        for i in range(s): put(im, x + i, y + s, R[0])
        put(im, x, y, R[min(6, k + 1)])
    return im

def dirt(seed, base, ruts=False):
    R = hsv_ramp(base, 7, step=.09); v = fbm(seed); im = quant(v, R, [(0, 2), (.42, 3), (.6, 4)])
    r = np.random.RandomState(seed)
    for _ in range(160):
        x, y = r.randint(N), r.randint(N); put(im, x, y, R[1]); put(im, x + 1, y, R[5])
    for _ in range(40):
        x, y = r.randint(N), r.randint(N); put(im, x, y, R[5]); put(im, x + 1, y, R[5]); put(im, x, y + 1, R[1]); put(im, x+1, y+1, R[1])
    return im

def voronoi_edges(seed, cell):
    r = np.random.RandomState(seed); pts = [(r.randint(N), r.randint(N)) for _ in range((N // cell) ** 2)]
    yy, xx = np.mgrid[0:N, 0:N]; d1 = np.full((N, N), 1e9); d2 = np.full((N, N), 1e9)
    for px, py in pts:
        for ox in (-N, 0, N):
            for oy in (-N, 0, N):
                d = np.hypot(xx - px - ox, yy - py - oy); d2 = np.minimum(d2, np.maximum(d1, d)); d1 = np.minimum(d1, d)
    return (d2 - d1) < 1.0
def setts(seed, base, s=5):
    # town paving seen from far above: a mottled stone surface with tiny, broken joints (a stone is a texel or two at
    # this scale, so no stone grid shows), worn to earth along the middle in patches, a little moss at the edges
    R = hsv_ramp(base, 7, step=.06); r = np.random.RandomState(seed)
    v = fbm(seed, Gs=(4, 8, 16, 32)); im = quant(v, R, [(0, 2), (.38, 3), (.62, 4)])
    sp = r.rand(N, N); im[sp < .16] = R[2]; im[sp > .9] = R[5]
    j = voronoi_edges(seed + 1, 3) & (fbm(seed + 2, Gs=(16, 32)) > .5) & (r.rand(N, N) < .55); im[j] = R[1]
    D = hsv_ramp((140, 118, 88), 5, step=.07); wear = fbm(seed + 4, Gs=(4, 8, 16)) > .7
    im[wear & (r.rand(N, N) < .7)] = D[2]
    for _ in range(140):
        x, y = r.randint(N), r.randint(N); put(im, x, y, (104, 118, 76))
    return im

def concrete(seed, base, joint=5, lines=None):
    # pavement seen from far above: pale concrete, a faint joint every few texels (one step darker, broken), stains
    R = hsv_ramp(base, 7, step=.05); r = np.random.RandomState(seed)
    v = fbm(seed, Gs=(4, 8, 16, 32)); im = quant(v, R, [(0, 3), (.34, 4), (.66, 5)])
    sp = r.rand(N, N); im[sp < .1] = R[3]; im[sp > .94] = R[6]
    yy, xx = np.mgrid[0:N, 0:N]; J = ((xx % joint == 0) | (yy % joint == 0)) & (r.rand(N, N) < .6); im[J] = R[2]
    st = fbm(seed + 3, Gs=(8, 16, 32)) > .7; im[st & (sp < .5)] = R[2]
    return im

def parking(seed):
    # a car park: asphalt with bays a car wide (5 texels) and 9 deep, faded lines, oil stains
    im = tiled(f'{_CX}/modern/asphalt.png').copy(); r = np.random.RandomState(seed)
    for y in range(N):
        for x in range(N):
            by, bx = y % 22, x % 5
            if bx == 0 and by not in (0, 10, 11, 21) and r.rand() < .7: im[y, x] = (150, 152, 150)
    for _ in range(60):
        x, y = r.randint(N), r.randint(N); put(im, x, y, (56, 58, 64)); put(im, x + 1, y, (60, 62, 68))
    return im

def field_rows(seed, base, row=6, kind='crop'):
    # crop rows along x (the shader turns them per field); kind crop | plough | stubble | young
    R = hsv_ramp(base, 7, step=.11); im = np.zeros((N, N, 3), np.uint8); v = fbm(seed); r = np.random.RandomState(seed)
    for y in range(N):
        k = y % row
        for x in range(N):
            if kind == 'plough': idx = [1, 2, 3, 4, 3, 2][k % 6]
            elif kind == 'young': idx = 4 if k == 0 else 3 if k == 1 and (x + y) % 3 else 1 if k == row - 1 else 2
            else: idx = 5 if k == 0 else 4 if k == 1 else 3 if k < row - 1 else 1
            if v[y, x] > .62 and idx > 1: idx -= 1
            im[y, x] = R[idx]
    if kind == 'crop':
        for _ in range(500):
            x, y = r.randint(N), r.randint(N)
            if y % row < 2: put(im, x, y, R[6])
    return im

def marsh(seed):
    base = grassy(seed, (96, 112, 60), tufts=500, dry=(150, 140, 86))
    W = np.array([(36, 58, 60), (48, 76, 74), (62, 94, 88), (110, 140, 126)], np.uint8)
    v = fbm(seed + 7, (4, 8, 16), (.55, .3, .15)); m = v > .56
    base[m] = W[1]; base[(v > .6)] = W[0]
    # shore pixels: a muddy rim and a light glint row on each pool
    mud = np.array((70, 64, 44), np.uint8); edge = m & ~np.roll(m, 1, 0); base[edge] = mud
    r = np.random.RandomState(seed)
    for _ in range(140):
        x, y = r.randint(N), r.randint(N)
        if v[y, x] > .6: put(base, x, y, W[3]); put(base, x + 1, y, W[2])
    return base

def paddy(seed):
    # flooded rice: dense green rows over a thin glint of water, earth bunds every 64 texels
    Wt = np.array([(58, 96, 104), (74, 118, 122), (110, 150, 146)], np.uint8); im = np.zeros((N, N, 3), np.uint8); im[:] = Wt[1]
    G = hsv_ramp((98, 146, 62), 7, step=.08); r = np.random.RandomState(seed); v = fbm(seed)
    for y in range(N):
        for x in range(N):
            ry = y % 4
            if ry < 3: k = 3 + (1 if ry == 0 else 0) + (1 if v[y, x] > .6 else 0) - (1 if v[y, x] < .38 else 0); im[y, x] = G[max(1, min(6, k))]
            elif r.rand() < .12: im[y, x] = Wt[2]
            elif r.rand() < .3: im[y, x] = Wt[0]
    E = hsv_ramp((150, 128, 92), 5, step=.08)
    for y in range(N):
        for x in range(N):
            if y % 64 in (0, 1) or x % 64 in (0, 1): im[y, x] = E[3 if (y % 64 == 0 or x % 64 == 0) else 1]
    return im

def winterize(im, seed, cover=.8):
    # snow over the ground: thresholded noise, a cool blue rim where bare ground shows
    S = snow(seed + 100); v = fbm(seed + 200, (4, 8, 16), (.5, .3, .2))
    m = v > (1 - cover) * .8 + .1; out = im.copy()
    f = out.astype(float); lum = f.mean(axis=2, keepdims=True)   # bare ground in winter is dormant: green dulled to straw-brown
    dull = np.concatenate([lum * 1.25 + 22, lum * 1.08 + 12, lum * .86 + 4], axis=2)   # lifted: dead leaves and straw, never a dark hole in the snow
    out = np.clip((f * .15 + dull * .85) * np.array([.8, .83, .9]), 0, 255).astype(np.uint8)
    out[m] = S[m]; rim = m & ~np.roll(m, -1, 0); out[rim] = (168, 180, 204)
    return out

def autumnize(im, amount=.7):
    f = im.astype(float); lum = f.mean(axis=2, keepdims=True)
    warm = np.concatenate([lum * 1.25 + 18, lum * 1.0 + 6, lum * .55], axis=2)
    return np.clip(f * (1 - amount) + warm * amount, 0, 255).astype(np.uint8)

SEASONAL = {}
def seasonal(name, summer, spring=None, autumn=None, winter=True, seed=0, cover=.8):
    layer(name + '@summer', summer)
    layer(name + '@spring', spring if spring is not None else summer)
    layer(name + '@autumn', autumn if autumn is not None else summer)
    layer(name + '@winter', winterize(summer, seed, cover) if winter is True else winter if winter is not None else summer)

FLOW_SPRING = [((236, 220, 96), 40), ((240, 240, 236), 30), ((206, 120, 168), 18)]
FLOW_SUMMER = [((236, 210, 90), 14), ((230, 230, 224), 8)]
g_sum = grassy(11, (92, 140, 64), FLOW_SUMMER)
seasonal('grass', g_sum, grassy(11, (104, 156, 66), FLOW_SPRING), grassy(11, (138, 138, 66), [((200, 120, 50), 30)], dry=(176, 150, 86)), seed=11, cover=.88)
m_sum = grassy(12, (132, 150, 72), FLOW_SUMMER, tufts=600, dry=(196, 176, 104))
seasonal('meadow', m_sum, grassy(12, (118, 158, 70), FLOW_SPRING, tufts=600), grassy(12, (168, 146, 80), tufts=600, dry=(200, 160, 90)), seed=12)
h_sum = grassy(13, (100, 128, 70), tufts=380, heather=900, stones=60)
seasonal('hillgrass', h_sum, grassy(13, (100, 140, 70), FLOW_SPRING, tufts=380, stones=60), grassy(13, (140, 120, 76), tufts=380, heather=1400, stones=60), seed=13)
f_sum = floor_litter(14, (58, 80, 44), [(84, 96, 48), (110, 92, 52), (64, 56, 40)], moss=(76, 112, 52))
seasonal('forestfloor', f_sum, None, floor_litter(14, (82, 70, 42), [(196, 100, 40), (222, 150, 56), (160, 70, 36)], n=1100), seed=14, cover=.9)
c_sum = floor_litter(15, (64, 62, 44), [(120, 84, 52), (96, 70, 46), (70, 90, 50)], n=900, moss=(70, 96, 54))
seasonal('needles', c_sum, seed=15, cover=.9)
j_sum = floor_litter(16, (44, 84, 46), [(60, 120, 56), (36, 70, 40), (90, 140, 60)], n=700, moss=(56, 110, 50))
seasonal('jungle', j_sum, winter=None, seed=16)
seasonal('deadfloor', floor_litter(17, (90, 84, 70), [(120, 110, 90), (70, 64, 56), (104, 96, 78)], n=900), seed=17)
seasonal('marsh', marsh(18), None, autumnize(marsh(18), .45), winterize(marsh(18), 18, .9), seed=18)
layer('sand', sand(19, (206, 178, 120)))
layer('sand@winter', sand(19, (196, 178, 140)))
layer('snow', snow(20))
# rock faces: horizontal strata of rounded slabs (Voronoi cells stretched sideways), each slab lit along its top edge
# and shadowed along its bottom, cracks between; reads as layered cliff on side-projected faces, as ledges from above
def strata(seed, base, cell=9, stretch=2.2, crack=0):
    R = hsv_ramp(base, 7, hue_shift=10, step=.11); r = np.random.RandomState(seed)
    n = (N // cell) ** 2; pts = np.stack([r.randint(0, N, n), r.randint(0, N, n)], 1)
    yy, xx = np.mgrid[0:N, 0:N]; best = np.full((N, N), 1e9); lab = np.zeros((N, N), int)
    for k, (px, py) in enumerate(pts):
        for ox in (-N, 0, N):
            for oy in (-N, 0, N):
                d = ((xx - px - ox) / stretch) ** 2 + (yy - py - oy) ** 2; m = d < best; best[m] = d[m]; lab[m] = k
    band = (fbm(seed + 2, Gs=(2, 4)) * 2.2).astype(int)                # broad bands of lighter / darker stone
    tone = r.choice([2, 3, 3, 4], n)
    im = np.zeros((N, N, 3), np.uint8)
    for y in range(N):
        for x in range(N):
            k = lab[y, x]; t = min(5, max(1, tone[k] + band[(y // 16 * 16) % N, x] - 1))
            up, dn = lab[(y - 1) % N, x], lab[(y + 1) % N, x]
            if up != k: t = min(6, t + 1)                                  # lit top lip
            elif dn != k: t = 0 if crack else 1                            # shadowed underside
            elif lab[y, (x + 1) % N] != k and r.rand() < .5: t = max(1, t - 1)   # faint joint
            im[y, x] = R[t]
    for _ in range(50):  # grit
        x, y = r.randint(N), r.randint(N); put(im, x, y, R[r.choice([1, 5])])
    return im
def pebbles(seed, base, ground, cell=5):
    R = hsv_ramp(base, 7, step=.07); Gd = hsv_ramp(ground, 7, step=.05); r = np.random.RandomState(seed)
    im = quant(fbm(seed + 4, Gs=(8, 16, 32)), Gd, [(0, 2), (.5, 3)])
    for _ in range(int(N * N / (cell * cell) * .55)):
        x, y = r.randint(N), r.randint(N); w, h = r.randint(2, cell + 1), r.randint(2, cell)
        t = r.choice([2, 3, 3, 4])
        for j in range(h):
            for i in range(w):
                c = R[t]
                if j == 0: c = R[min(6, t + 1)]
                elif j == h - 1: c = R[max(0, t - 2)]
                put(im, x + i, y + j, c)
    return im
layer('rock', strata(21, (152, 144, 134), cell=12, stretch=3.4))
layer('rock_dark', strata(22, (112, 113, 124), cell=13, stretch=3.4, crack=1))
layer('scree', pebbles(23, (160, 152, 140), (124, 116, 104)))
layer('road', dirt(24, (150, 122, 86)))
layer('setts', setts(25, (138, 134, 128)))
layer('shingle', gravel(26, (176, 166, 148), size=(1, 3), n=1300))
layer('mud', dirt(27, (92, 76, 56)))
layer('ash', gravel(28, (96, 88, 82), size=(1, 2), n=500))
layer('scorch', dirt(29, (64, 54, 46)))
seasonal('scrub', grassy(30, (150, 140, 86), tufts=300, dry=(190, 170, 110), stones=80), winter=True, seed=30)
seasonal('wheat', field_rows(31, (214, 176, 84)), field_rows(31, (128, 168, 70), kind='young'), field_rows(31, (176, 150, 96), kind='stubble'), seed=31)
seasonal('greencrop', field_rows(32, (98, 146, 58), 5), field_rows(32, (112, 160, 70), 5, 'young'), field_rows(32, (150, 140, 70), 5), seed=32)
seasonal('plough', field_rows(33, (124, 92, 62), 6, 'plough'), seed=33)
seasonal('fallow', grassy(34, (150, 156, 80), tufts=500, dry=(196, 180, 110)), None, grassy(34, (170, 150, 86), tufts=500, dry=(200, 170, 96)), seed=34)
seasonal('paddy', paddy(35), None, autumnize(paddy(35), .5), winter=None, seed=35)
layer('farmyard', dirt(36, (128, 106, 78)))
layer('riverbed', gravel(37, (110, 104, 88), size=(1, 3), n=700))

# cracked ground: dry earth broken into small polygons (wasteland); old concrete/asphalt slabs with weeds (ruins)
def cracked(seed, base, cell=7):
    R = hsv_ramp(base, 7, step=.07); r = np.random.RandomState(seed); v = fbm(seed + 3)
    im = quant(v, R, [(0, 2), (.4, 3), (.6, 4)])
    e = voronoi_edges(seed, cell) & (fbm(seed + 5, Gs=(16, 32)) > .38)   # cracks break off here and there
    im[e] = R[1]
    for _ in range(220):
        x, y = r.randint(N), r.randint(N); put(im, x, y, R[5])
    return im
def slabs(seed, base, s=16, weeds=200, fill=None, gone_at=.52):
    # a ruined city's ground: broken paving of uneven slabs, many lifted or gone to dirt and sand, cracks and weeds
    R = hsv_ramp(base, 7, step=.07); r = np.random.RandomState(seed)
    D = hsv_ramp((138, 114, 84), 5, step=.08); im = np.zeros((N, N, 3), np.uint8)
    dv = fbm(seed + 3); im[:] = D[2]; im[dv > .58] = D[3]; im[dv < .4] = D[1]
    gone = fbm(seed + 7, Gs=(4, 8, 16)) < gone_at
    if fill is not None: im[:] = fill
    y = 0
    while y < N:
        h = r.choice([3, 4, 4, 5]); x = -r.randint(0, 6)
        while x < N:
            w = r.choice([3, 4, 5, 6]); k = r.choice([2, 3, 3, 4, 4, 5])
            for yy in range(h - 1):
                for xx in range(w - 1):
                    px, py = (x + xx) % N, (y + yy) % N
                    if gone[py, px] or r.rand() < .02: continue
                    c = R[k]
                    if yy == 0 and r.rand() < .5: c = R[min(6, k + 1)]
                    im[py, px] = c
            x += w
        y += h
    e = voronoi_edges(seed, 20) & (fbm(seed + 5, Gs=(16, 32)) > .55); im[e & ~gone] = R[1]
    G = hsv_ramp((96, 116, 54), 7)
    for _ in range(weeds):
        x, y = r.randint(N), r.randint(N)
        for k in range(r.randint(2, 5)): put(im, x + r.randint(-1, 2), y + r.randint(-1, 2), G[r.randint(1, 5)])
    for _ in range(90):
        x, y = r.randint(N), r.randint(N); put(im, x, y, R[5]); put(im, x + 1, y, (128, 82, 66))
    return im
layer('cracked', cracked(81, (128, 110, 88)))
layer('rubbleground', slabs(82, (122, 120, 114)))
layer('toxicmud', dirt(83, (78, 84, 52)))

# modern and cyberpunk town ground: Codex's pixel tiles (codex/modern, codex/cyber), repeated to the layer size
def tiled(path):
    a = np.asarray(Image.open(path).convert('RGB')); h, w = a.shape[:2]
    return np.tile(a, (N // h, N // w, 1))
import os
_CX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'codex')
layer('asphalt', tiled(f'{_CX}/modern/asphalt.png'))
layer('sidewalk', concrete(90, (168, 168, 164)))
def lawn(seed):
    # a mown lawn from far above: short even grass, faint mowing stripes a few texels wide (not a house wide)
    im = grassy(seed, (100, 126, 70), tufts=160).astype(float); yy = np.mgrid[0:N, 0:N][0]
    im[(yy // 3) % 2 == 0] *= 1.05
    return np.clip(im, 0, 255).astype(np.uint8)
_lawn = lawn(92)
layer('lawn@summer', _lawn); layer('lawn@spring', _lawn); layer('lawn@autumn', autumnize(_lawn.copy(), .35)); layer('lawn@winter', winterize(_lawn.copy(), 84))
layer('parking', parking(91))
layer('wetasphalt', tiled(f'{_CX}/cyber/asphalt_wet.png'))
layer('grate', tiled(f'{_CX}/cyber/grate.png'))

# the overgrown city (zombie and other fallen-modern worlds): the same broken paving and asphalt, taken back by grass.
# Where the slabs are gone, grass fills in (not dirt); moss greens the slabs' edges; weeds thick in every crack.
def wild(base_im, seed, grass, gone_at=.5, crack_cell=14, moss=(84, 112, 58)):
    im = base_im.copy(); r = np.random.RandomState(seed)
    gone = fbm(seed + 7, Gs=(4, 8, 16)) < gone_at
    im[gone] = grass[gone]
    M = hsv_ramp(moss, 5, step=.08); mv = fbm(seed + 9, Gs=(8, 16, 32))
    mossy = (mv > .56) & ~gone
    f = im.astype(float); f[mossy] = f[mossy] * .45 + np.array(M[2], float) * .55; im = f.astype(np.uint8)
    e = voronoi_edges(seed, crack_cell) & (fbm(seed + 5, Gs=(16, 32)) > .42) & ~gone
    G = hsv_ramp((92, 128, 58), 7)
    ys, xs = np.nonzero(e)
    for y, x in zip(ys, xs):
        if r.rand() < .55: put(im, x, y, G[r.randint(2, 5)])
        if r.rand() < .12: put(im, x, y - 1, G[5])
    # rims: a dark line where grass meets slab, so the lifted paving reads as raised
    rim = gone & ~np.roll(gone, 1, 0); im[rim & ~np.roll(gone, -1, 1)] = (70, 80, 52)
    return im
_ws = None   # old broken paving: slabs() over grass (below)
_wg = grassy(86, (96, 132, 62), tufts=700, dry=(170, 160, 96))
_wa = tiled(f'{_CX}/modern/asphalt.png')
_wsp = grassy(86, (106, 148, 64), FLOW_SPRING, tufts=700)
seasonal('wildslabs', wild(slabs(89, (128, 126, 120), fill=_wg, gone_at=.44), 87, _wg, gone_at=.22), wild(slabs(89, (128, 126, 120), fill=_wsp, gone_at=.44), 87, _wsp, gone_at=.22), autumnize(wild(slabs(89, (128, 126, 120), fill=_wg, gone_at=.44), 87, _wg, gone_at=.22), .45), seed=87, cover=.8)
seasonal('wildasphalt', wild(_wa, 88, _wg, gone_at=.38, crack_cell=18), wild(_wa, 88, grassy(86, (106, 148, 64), FLOW_SPRING, tufts=700), gone_at=.38, crack_cell=18), autumnize(wild(_wa, 88, _wg, gone_at=.38, crack_cell=18), .4), seed=88, cover=.75)

names = [n for n, _ in LAYERS]
atlas = np.concatenate([im for _, im in LAYERS], axis=0)
Image.fromarray(atlas).save(f'{OUT}/ground.png')
json.dump({'size': N, 'layers': names}, open(f'{OUT}/ground.json', 'w'))
print(len(names), 'layers')

# ---- model textures (32x32/64x64, into assets/m): stone for walls, rubble for ruins and cottages
def courses(seed, base, bw=8, bh=4, W=32, H=32, var=.08):
    R = hsv_ramp(base, 7, step=var); im = np.zeros((H, W, 3), np.uint8); im[:] = R[1]; r = np.random.RandomState(seed)
    for row in range(H // bh):
        off = (bw // 2) * (row % 2)
        for col in range(-1, W // bw + 1):
            k = r.choice([2, 3, 3, 4, 4, 5]); x0 = col * bw + off; y0 = row * bh
            for y in range(bh - 1):
                for x in range(bw - 1):
                    c = R[k]
                    if y == 0: c = R[min(6, k + 1)]
                    if y == bh - 2 or x == bw - 2: c = R[max(1, k - 1)]
                    put2(im, x0 + x, y0 + y, c)
    return im
def put2(im, x, y, c): im[y % im.shape[0], x % im.shape[1]] = c
def rubble(seed, base, W=32, H=32):
    R = hsv_ramp(base, 7, step=.1); im = np.zeros((H, W, 3), np.uint8); im[:] = R[1]; r = np.random.RandomState(seed)
    y = 0
    while y < H:
        h = r.choice([3, 4, 5]); x = -r.randint(4)
        while x < W:
            w = r.choice([3, 4, 5, 6]); k = r.choice([2, 3, 4, 4, 5])
            for yy in range(h - 1):
                for xx in range(w - 1): put2(im, x + xx, y + yy, R[min(6, k + 1)] if yy == 0 and xx > 0 else R[k])
            x += w
        y += h
    return im
from PIL import Image as _I
_I.fromarray(courses(61, (176, 170, 158))).save(f'{OUT}/m/wallstone.png')
_I.fromarray(courses(62, (150, 146, 140), bw=6, bh=3)).save(f'{OUT}/m/towerstone.png')
_I.fromarray(rubble(63, (150, 142, 128))).save(f'{OUT}/m/rubble.png')
_I.fromarray(courses(64, (196, 188, 172), bw=10, bh=5, var=.05)).save(f'{OUT}/m/limestone.png')

# ---- thatch (assets/m/roof_thatch.png, 64x64 at 24 texels/unit): courses of bundled reed laid up the slope.
# Image bottom is the eave side (v = 0). Each course: fine vertical strands (one texel each, their own tone), the butt
# ends along its lower edge lighter and ragged (strand ends hang a texel or two over the course below), a soft shadow
# under them; bundles drift in tone so a roof isn't a uniform sheet; weathered grey patches from tileable noise.
def thatch(seed, W=64, H=64, ch=4):
    r = np.random.RandomState(seed)
    R = np.array([(92, 74, 46), (120, 98, 62), (146, 120, 78), (166, 138, 90), (184, 156, 102), (200, 174, 118), (216, 194, 140)], float)
    grey = np.array([128, 120, 102], float)
    wn = vnoise(seed + 3, 4, W)[:H, :W]
    tone = np.zeros((H, W)); rows = H // ch; PROF = [-.5, -.1, .25, .6]
    for row in range(rows):
        y0 = row * ch; bx = r.randint(6)
        while bx < W + 6:                                          # bundles 4-8 texels wide with their own tone
            bw = r.randint(4, 9); bt = 2.0 + r.choice([-.5, 0, 0, .3, .6])
            for x in range(bx, bx + bw):
                st = bt + r.choice([-1, -.6, -.2, .2, .6, 1])   # each strand a shade of its own, top to bottom
                for y in range(ch):
                    # lighter toward the butt ends (lower rows), darker where tucked under the course above
                    tone[y0 + y, x % W] = st + PROF[y] + (r.rand() - .5) * .25
            bx += bw
    # the ragged eave line of each course: under the butts a shadow row, with strand ends hanging into it
    for row in range(rows):
        sh = ((row + 1) * ch) % H
        for x in range(W):
            hang = r.rand() < .15
            tone[sh, x] = tone[(sh - 1) % H, x] - .2 if hang else tone[sh, x] - 1.1
            
    k = np.clip(np.round(tone), 0, 6).astype(int); im = R[k]
    a = (np.clip((wn - .5) * 1.2, 0, .35))[..., None]
    im = im * (1 - a) + (im * .6 + grey * .4) * a
    im = (im * .86 + im.mean(axis=2, keepdims=True) * .14) * .84   # soft: a little of the saturation out; weathered darker so it holds up in full sun
    return np.clip(im, 0, 255).astype(np.uint8)
_I.fromarray(thatch(71)).save(f'{OUT}/m/roof_thatch.png')
