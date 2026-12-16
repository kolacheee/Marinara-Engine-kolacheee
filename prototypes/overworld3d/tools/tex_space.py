# Pixel-art textures for the space-opera overworld (python3 tools/tex_space.py assets): equirectangular planet maps
# (two sizes each, so small and large bodies keep a similar texel size), star surface, cloud layer, ring strips, hull
# panels, window strips (with emissive maps), solar cells, truss, alien ruin stone, greenhouse glass and asteroid rock.
# Everything is posterised onto hand-picked hue-shifted ramps with ordered dither between steps; no blur, no gradients.
import sys, os, numpy as np
from PIL import Image
OUT = os.path.join(sys.argv[1] if len(sys.argv) > 1 else 'assets', 'm', 'space')
os.makedirs(OUT, exist_ok=True)

def hexs(l): return np.array([[int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16)] for h in l], np.uint8)
def save(name, im): Image.fromarray(im).save(f'{OUT}/{name}.png')
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], float) / 16 + 1 / 32
def bayer(h, w): return np.tile(BAYER, (h // 4 + 1, w // 4 + 1))[:h, :w]
def post(v, ramp, dither=.6):
    """value 0..1 -> ramp colour, with an ordered dither between neighbouring steps"""
    n = len(ramp); f = np.clip(v, 0, 1) * (n - 1); h, w = v.shape
    i = np.floor(f + .5 + (bayer(h, w) - .5) * dither).astype(int)
    return ramp[np.clip(i, 0, n - 1)]

# ---- 3D value noise (sampled on the sphere, so equirect maps have no seam)
def hash3(ix, iy, iz, seed):
    h = (ix.astype(np.int64) * 374761393 + iy.astype(np.int64) * 668265263 + iz.astype(np.int64) * 2147483647 + seed * 1274126177) & 0xffffffff
    h = ((h ^ (h >> 13)) * 1274126177) & 0xffffffff; h ^= h >> 16
    return h / 4294967296.0
def vn3(p, seed):
    i = np.floor(p).astype(np.int64); f = p - i; f = f * f * (3 - 2 * f); o = 0
    for dz in (0, 1):
        for dy in (0, 1):
            for dx in (0, 1):
                w = (f[..., 0] if dx else 1 - f[..., 0]) * (f[..., 1] if dy else 1 - f[..., 1]) * (f[..., 2] if dz else 1 - f[..., 2])
                o = o + w * hash3(i[..., 0] + dx, i[..., 1] + dy, i[..., 2] + dz, seed)
    return o
def fbm3(p, seed, octv=5, lac=2.03, gain=.5):
    v = 0; a = .5; t = 0; f = 1.0
    for k in range(octv): v = v + a * vn3(p * f, seed + k * 17); t += a; a *= gain; f *= lac
    return v / t
def ridged3(p, seed, octv=4):
    v = 0; a = .5; t = 0; f = 1.0
    for k in range(octv): n = 1 - np.abs(vn3(p * f, seed + k * 23) * 2 - 1); v = v + a * n * n; t += a; a *= .5; f *= 2.1
    return v / t
def sphere(W, H):
    lon = (np.arange(W) + .5) / W * 2 * np.pi; lat = ((np.arange(H) + .5) / H - .5) * np.pi
    lon, lat = np.meshgrid(lon, lat)
    return np.stack([np.cos(lat) * np.cos(lon), np.sin(lat), np.cos(lat) * np.sin(lon)], -1), lat
def norm(v, lo=None, hi=None):
    lo = np.percentile(v, 2) if lo is None else lo; hi = np.percentile(v, 98) if hi is None else hi
    return np.clip((v - lo) / (hi - lo), 0, 1)
def craters(P, v, n, seed, rmin=.05, rmax=.22, depth=.2):
    r = np.random.RandomState(seed)
    for _ in range(n):
        c = r.randn(3); c /= np.linalg.norm(c); rad = rmin + (rmax - rmin) * r.rand() ** 2.5
        d = np.arccos(np.clip(P @ c, -1, 1)) / rad
        lit = (P[..., 1] - c[1]) / rad   # rim brighter on its upper side, floor darker at the top (a carved bowl)
        v = np.where(d < .72, v - depth * (.6 + .5 * np.clip(lit, -1, 1)), v)
        v = np.where((d >= .72) & (d < 1.0), v + depth * (.5 - .5 * np.clip(lit, -1, 1)), v)
    return v

OCEAN = hexs(['#0d1b4a', '#123070', '#1a4a94', '#2470b0', '#3d9cc4', '#7fd0d8'])
LAND = hexs(['#1f4a3a', '#2f6b3c', '#4f8a3e', '#86a84a', '#b9b866', '#a89474', '#8a7450', '#d8d0c0', '#ffffff'])
JUNGLE = hexs(['#12382e', '#1c5434', '#2c7438', '#4a9440', '#7cb048', '#8a8450', '#6e6048', '#c8c0b0', '#f4f4f0'])
DESERT = hexs(['#5a2c2a', '#8a4430', '#b8683a', '#d89850', '#ecc478', '#f8e4a8'])
ICE = hexs(['#3a5a8a', '#5a86b4', '#8ab4d4', '#bcdcec', '#e4f4f8', '#ffffff'])
CRUST = hexs(['#140c14', '#241420', '#3a1c24', '#54262a', '#6e3430'])
GLOW = hexs(['#a02010', '#e04a10', '#ff9020', '#ffe060'])
BARREN = hexs(['#2c2a3a', '#454254', '#62606e', '#85828a', '#aaa6a4', '#d0ccc0'])
RUST = hexs(['#3a1620', '#64242a', '#8e3a2c', '#b85a34', '#d88850', '#ecb880'])
GAS_A = hexs(['#5a3428', '#8a5438', '#b87c4c', '#d8a870', '#ecd0a0', '#f8ecd0'])
GAS_B = hexs(['#102a5a', '#18488a', '#2470b0', '#3aa0c8', '#80d0d8', '#d0f4ec'])
GAS_C = hexs(['#2a1048', '#521c78', '#8a30a0', '#c050b0', '#ec88c0', '#fcd0dc'])
TOXIC = hexs(['#243018', '#465a1c', '#7a8a24', '#b4b030', '#e0d860', '#f4f4a8'])
STAR = hexs(['#a89a84', '#c8bca4', '#e4dccc', '#f6f2e8', '#ffffff'])

def terran(W, H, seed, sea=.52, ramp=LAND, cap=.72):
    P, lat = sphere(W, H)
    h = norm(fbm3(P * 1.6 + fbm3(P * 2.2, seed + 5, 3)[..., None] * .5, seed, 6))
    moist = fbm3(P * 2.4, seed + 40, 4); al = np.abs(lat) / (np.pi / 2)
    land = h > sea; e = np.clip((h - sea) / (1 - sea), 0, 1)
    # land: lowland greens by moisture, dry belts, mountains, snow
    li = e * 3.0 + (moist - .5) * 3.2 + 1.2
    li = np.where(e > .6, 5 + (e - .6) * 7.5, np.clip(li, 0, 4.4))
    im = post(np.clip(li, 0, 8) / 8, ramp, .7)
    sea_v = np.clip((h / sea) ** 2.2, 0, 1) * .98
    im = np.where(land[..., None], im, post(sea_v, OCEAN, .7))
    ice = al + (fbm3(P * 5, seed + 9, 3) - .5) * .22 > cap + .12 * (~land)
    im = np.where(ice[..., None], post(.75 + .25 * fbm3(P * 9, seed + 3, 2), ICE, .8), im)
    return im
def desert(W, H, seed):
    P, lat = sphere(W, H)
    v = norm(fbm3(P * 2.0, seed, 5) * .6 + ridged3(P * 3.5 + fbm3(P * 2, seed + 3, 2)[..., None], seed + 7, 3) * .4)
    dune = .08 * np.sin((P[..., 1] * 26 + fbm3(P * 3, seed + 2, 2) * 9))
    v = np.clip(v + dune, 0, 1)
    mesa = fbm3(P * 3.2, seed + 90, 4) > .62
    v = np.where(mesa, v * .45, v * .8 + .2)
    return post(v, DESERT, .7)
def ice(W, H, seed):
    P, lat = sphere(W, H)
    v = norm(fbm3(P * 2.2, seed, 5)) * .5 + .5
    crack = ridged3(P * 3.0 + fbm3(P * 3, seed + 1, 2)[..., None] * .6, seed + 4, 2)
    v = np.where(crack > .8, v - .55, np.where(crack > .74, v - .25, v))
    sea = fbm3(P * 1.7, seed + 30, 4) < .36
    v = np.where(sea, v * .35, v)
    return post(v, ICE, .7)
def lava(W, H, seed):
    P, lat = sphere(W, H)
    crust = norm(fbm3(P * 3.0, seed, 5))
    r = ridged3(P * 2.6 + fbm3(P * 2.5, seed + 1, 3)[..., None] * .8, seed + 4, 3)
    pool = fbm3(P * 1.8, seed + 60, 4)
    g = np.maximum((r - .74) / .2, (pool - .62) / .12)
    im = post(crust, CRUST, .7); e = np.zeros_like(im)
    hot = g > 0
    gl = post(np.clip(g, 0, 1), GLOW, .6)
    im = np.where(hot[..., None], gl, im); e = np.where(hot[..., None], gl, e)
    return im, e
def barren(W, H, seed, ramp=BARREN, ncr=70, caps=False):
    P, lat = sphere(W, H)
    v = norm(fbm3(P * 2.4, seed, 5)) * .55 + .25
    maria = fbm3(P * 1.5, seed + 20, 4) < .42
    v = np.where(maria, v - .2, v)
    v = craters(P, v, ncr, seed + 1)
    im = post(v, ramp, .6)
    if caps:
        al = np.abs(lat) / (np.pi / 2); c = al + (fbm3(P * 6, seed + 9, 3) - .5) * .2 > .82
        im = np.where(c[..., None], post(.8 + .2 * fbm3(P * 8, seed + 3, 2), ICE, .8), im)
    return im
def gas(W, H, seed, ramp, bands=7.0, storm=True):
    P, lat = sphere(W, H); s = lat / np.pi + .5
    turb = fbm3(P * np.array([2.2, 7.0, 2.2]), seed, 4) - .5
    fine = fbm3(P * np.array([5.0, 22.0, 5.0]), seed + 8, 3) - .5
    t = s * bands + turb * .9
    r = np.random.RandomState(seed); tone = r.rand(64) * .7 + .15
    bi = np.floor(t).astype(int) % 64; f = t - np.floor(t)
    v = tone[bi] * (1 - f) + tone[(bi + 1) % 64] * f
    v = v * .8 + .1 + fine * .2
    if storm:
        lon = np.arctan2(P[..., 2], P[..., 0]); c0, l0 = r.rand() * 4 - 2, (r.rand() - .5) * .7
        d = np.hypot((np.angle(np.exp(1j * (lon - c0)))) / .42, (lat - l0) / .16)
        v = np.where(d < .45, .95, np.where(d < 1, .78, np.where(d < 1.3, v * .5, v)))
    return post(np.clip(v, 0, 1), ramp, .7)
def toxic(W, H, seed):
    P, lat = sphere(W, H)
    q = P + (fbm3(P * 1.6, seed, 3)[..., None] - .5) * 1.6
    v = norm(fbm3(q * np.array([1.6, 3.4, 1.6]), seed + 3, 5))
    return post(v, TOXIC, .7)
def clouds(W, H, seed):
    P, lat = sphere(W, H)
    q = P + (fbm3(P * 1.4, seed, 3)[..., None] - .5) * 1.3
    v = fbm3(q * np.array([2.6, 5.5, 2.6]), seed + 3, 5)
    im = np.zeros((H, W, 4), np.uint8)
    im[..., :3] = np.where((v > .66)[..., None], [255, 255, 255], [208, 226, 240]); im[..., 3] = (v > .62) * 255
    return im
def star(W, H, seed):
    P, lat = sphere(W, H)
    cell = ridged3(P * 7 + fbm3(P * 4, seed, 2)[..., None], seed + 2, 2)
    v = norm(1 - cell) * .8 + .2
    spot = fbm3(P * 2.2, seed + 50, 3) > .7
    v = np.where(spot, v * .35, v)
    return post(v, STAR, .7)

# four sizes, so every body's map lands near the models' texel density (TD 24/unit) whatever its radius
for sfx, (W, H) in (('_s', (128, 64)), ('_m', (192, 96)), ('', (256, 128)), ('_l', (384, 192))):
    save('terran_a' + sfx, terran(W, H, 11, cap=.86))
    save('terran_b' + sfx, terran(W, H, 23, sea=.44, ramp=JUNGLE, cap=.8))
    save('ocean' + sfx, terran(W, H, 37, sea=.68, cap=.78))
    save('desert' + sfx, desert(W, H, 5))
    save('ice' + sfx, ice(W, H, 8))
    im, e = lava(W, H, 3); save('lava' + sfx, im); save('lava' + sfx + '_e', e)
    save('barren' + sfx, barren(W, H, 14))
    save('rust' + sfx, barren(W, H, 19, RUST, 28, True))
    # the two banded gas giants are Codex's (codex/space/planet_gas_*.png, 128x64), scaled up pixel for pixel
    for nm, cn, args in (('gas_a', 'a', (2, GAS_A, 8)), ('gas_b', 'b', (6, GAS_B, 5, False))):
        cp = os.path.join(os.path.dirname(__file__), '..', 'codex', 'space', f'planet_gas_{cn}.png')
        if os.path.exists(cp): save(nm + sfx, np.asarray(Image.open(cp).convert('RGB').resize((W, H), Image.NEAREST)))
        else: save(nm + sfx, gas(W, H, *args))
    save('gas_c' + sfx, gas(W, H, 9, GAS_C, 6))
    save('toxic' + sfx, toxic(W, H, 4))
    save('clouds' + sfx, clouds(W, H, 13))
save('star', star(256, 128, 1))
save('moon_a', barren(48, 24, 31, BARREN, 14))
save('moon_b', ice(48, 24, 33))
save('moon_c', barren(48, 24, 35, RUST, 10))

# ---- rings: a radial strip (u across the ring), bands and gaps
def ring(ramp, seed, W=32):
    r = np.random.RandomState(seed); im = np.zeros((4, W, 4), np.uint8); k = 3
    for x in range(W):
        if r.rand() < .45: k = int(np.clip(k + r.randint(-2, 3), 1, len(ramp) - 1))
        gap = x in (0, W - 1) or r.rand() < .16 or (W * .55 < x < W * .55 + 3)
        im[:, x, :3] = ramp[k]; im[:, x, 3] = 0 if gap else 255
    return im
save('ring_a', ring(GAS_A, 1)); save('ring_b', ring(ICE, 2)); save('ring_c', ring(BARREN, 3))

# ---- hull panels (32x32): staggered plates with dark seams, a lit top edge, vents and rivets
HULL_A = hexs(['#2a3048', '#454e68', '#66728a', '#8894a8', '#aab6c4', '#ccd8dc'])
HULL_B = hexs(['#14161f', '#20242f', '#2e3442', '#3e4656', '#525c6c', '#6a7684'])
HULL_W = hexs(['#5a5460', '#847c84', '#aca4a4', '#d0c8c0', '#e8e4d8', '#f8f6ee'])
HULL_O = hexs(['#5a2018', '#8a3418', '#b8501c', '#dc7424', '#f09a3c', '#fcc868'])
HULL_T = hexs(['#0e2c34', '#164650', '#20666c', '#30888a', '#54aca4', '#90d0c0'])
def hull(R, seed, pw=16, ph=8, W=32, H=32):
    r = np.random.RandomState(seed); im = np.zeros((H, W, 3), np.uint8)
    for row in range(H // ph):
        off = (pw // 2) * (row % 2)
        for col in range(W // pw + 1):
            k = r.choice([2, 3, 3, 3, 4]); x0 = col * pw - off; vent = r.rand() < .22; mark = r.rand() < .12
            for y in range(ph):
                for x in range(pw):
                    c = R[k]
                    if y == 0: c = R[min(5, k + 1)]
                    if y == ph - 1 or x == pw - 1: c = R[max(0, k - 2)]
                    if (x, y) in ((1, 1), (pw - 3, 1), (1, ph - 3), (pw - 3, ph - 3)): c = R[max(0, k - 1)]
                    if vent and 4 <= x < 10 and y in (3, 5): c = R[max(0, k - 2)]
                    if mark and 10 <= x < 13 and y == 2: c = R[5]
                    im[(row * ph + y) % H, (x0 + x) % W] = c
    return im
save('hull_a', hull(HULL_A, 1)); save('hull_b', hull(HULL_B, 2, 8, 8)); save('hull_w', hull(HULL_W, 3, 16, 16))
save('hull_o', hull(HULL_O, 4, 16, 8)); save('hull_t', hull(HULL_T, 5, 8, 16))
# window strip: hull with two rows of small panes, most lit (warm, a few cool); emissive map alongside
def win(R, seed, W=32, H=32):
    r = np.random.RandomState(seed); im = hull(R, seed + 10, 16, 16, W, H); e = np.zeros_like(im)
    for y0 in (5, 21):
        im[y0 - 2, :] = R[1]; im[y0 + 4, :] = R[1]; im[y0 - 1:y0 + 4, :] = R[0]
        for x in range(1, W, 4):
            u = r.rand(); c = (255, 214, 120) if u < .55 else (160, 240, 255) if u < .68 else (40, 48, 72)
            im[y0:y0 + 3, x:x + 2] = c
            if u < .68: e[y0:y0 + 3, x:x + 2] = c
    return im, e
for n, R, s in (('win_a', HULL_A, 1), ('win_b', HULL_B, 2), ('win_w', HULL_W, 3)):
    im, e = win(R, s); save(n, im); save(n + '_e', e)
# solar cells
def solar():
    R = hexs(['#0c1440', '#142a6a', '#1c4494', '#3068b8', '#8894a8']); r = np.random.RandomState(5); im = np.zeros((32, 32, 3), np.uint8)
    for y in range(32):
        for x in range(32):
            cx, cy = x % 8, y % 8; k = 1 + ((x // 8 + y // 8) % 2)
            if cx == 7 or cy == 7: k = 4 if (cx == 7 and cy == 7) or (x % 16 == 15) else 0
            elif cx + cy == 3: k = 3
            im[y, x] = R[k]
    return im
save('solar', solar())
# truss: chords and cross braces, see-through between
def truss():
    R = HULL_B; im = np.zeros((32, 32, 4), np.uint8)
    for y in range(32):
        for x in range(32):
            cx, cy = x % 16, y % 16; c = None
            if cy < 2 or cy >= 14: c = R[4] if cy in (0, 14) else R[2]
            elif cx < 2: c = R[3]
            elif abs(cx - cy) <= 0 or abs(cx - (15 - cy)) <= 0: c = R[3]
            elif cx - cy == 1 or cx - (15 - cy) == 1: c = R[1]
            if c is not None: im[y, x, :3] = c; im[y, x, 3] = 255
    return im
save('truss', truss())
# alien ruin stone: big dark slabs with glowing circuit glyphs
def ruin(seed=4):
    R = hexs(['#0a1418', '#162a32', '#22424a', '#346068', '#4a848a', '#6aa8a4']); r = np.random.RandomState(seed)
    im = hull(R, seed, 16, 16); e = np.zeros_like(im); G = [(64, 224, 208), (160, 255, 236)]
    for _ in range(7):
        x, y = r.randint(0, 32), r.randint(0, 32); d = r.randint(0, 2)
        for seg in range(r.randint(2, 4)):
            L = r.randint(3, 8)
            for i in range(L):
                im[y % 32, x % 32] = G[0]; e[y % 32, x % 32] = G[0]
                if d: x += 1
                else: y += 1
            d = 1 - d
        im[y % 32, x % 32] = G[1]; e[y % 32, x % 32] = G[1]
    return im, e
im, e = ruin(); save('ruin', im); save('ruin_e', e)
# greenhouse glass: crop rows under a white frame
def dome():
    R = hexs(['#1c4a34', '#2a7a48', '#48a858', '#88d070', '#d0f0a0']); F = hexs(['#aab6c4', '#e8f0f0']); r = np.random.RandomState(2)
    im = np.zeros((32, 32, 3), np.uint8); e = np.zeros_like(im)
    for y in range(32):
        for x in range(32):
            k = [1, 2, 3, 2][(y + (x // 8) * 2) % 4]
            if r.rand() < .08: k = min(4, k + 1)
            c = R[k]; g = True
            if x % 8 == 0 or y % 16 == 0: c = F[1 if y % 16 == 0 else 0]; g = False
            im[y, x] = c
            if g: e[y, x] = (c * .55).astype(np.uint8)
    return im, e
im, e = dome(); save('dome', im); save('dome_e', e)

# ---- asteroid rock (64x64, tileable): blotchy strata, pits with lit rims, cracks
def vn2p(x, y, per, seed):
    ix, iy = np.floor(x).astype(np.int64), np.floor(y).astype(np.int64); fx, fy = x - ix, y - iy
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); z = np.zeros_like(ix)
    h = lambda a, b: hash3(a % per, b % per, z, seed)
    return (h(ix, iy) * (1 - fx) + h(ix + 1, iy) * fx) * (1 - fy) + (h(ix, iy + 1) * (1 - fx) + h(ix + 1, iy + 1) * fx) * fy
def rock(R, seed, N=64, ore=None):
    y, x = np.mgrid[0:N, 0:N].astype(float); v = 0; a = .5; t = 0
    for k, per in enumerate((4, 8, 16, 32)): v = v + a * vn2p(x * per / N, y * per / N, per, seed + k); t += a; a *= .55
    v = norm(v / t) * .6 + .2; r = np.random.RandomState(seed)
    for _ in range(9):
        cx, cy, rad = r.randint(0, N), r.randint(0, N), r.choice([2, 2, 3, 4, 6])
        dx = (x - cx + N / 2) % N - N / 2; dy = (y - cy + N / 2) % N - N / 2; d = np.hypot(dx, dy) / rad
        v = np.where(d < .75, v - .22 + .12 * (dy / rad), v); v = np.where((d >= .75) & (d < 1.1), v + .16 * np.sign(dy + dx * .3), v)
    crack = np.abs(vn2p(x * 8 / N, y * 8 / N, 8, seed + 30) - .5) < .012
    v = np.where(crack, v - .3, v)
    im = post(v, R, .5); e = np.zeros_like(im)
    if ore is not None:
        o = vn2p(x * 16 / N, y * 16 / N, 16, seed + 77) * vn2p(x * 4 / N, y * 4 / N, 4, seed + 78)
        m = o > .54; m2 = o > .62
        im = np.where(m[..., None], ore[0], im); im = np.where(m2[..., None], ore[1], im)
        e = np.where(m2[..., None], ore[0], e)
    return im, e
ROCK_A = hexs(['#1c1820', '#342c30', '#4e4240', '#6a5a50', '#8a7864', '#a89880'])
ROCK_B = hexs(['#161a24', '#262c3a', '#3a4252', '#525c6a', '#6e7a84', '#909c9c'])
save('rock_a', rock(ROCK_A, 1)[0]); save('rock_b', rock(ROCK_B, 2)[0])
im, e = rock(ROCK_B, 3, ore=hexs(['#30c0d8', '#b0f8ff'])); save('rock_ore', im); save('rock_ore_e', e)
im, e = rock(ROCK_A, 4, ore=hexs(['#ff9020', '#ffe060'])); save('rock_hot', im); save('rock_hot_e', e)
print('space textures ->', OUT, len(os.listdir(OUT)))

# ---- hull plating: Codex's reworked set C panels (pale blue-grey / gunmetal grid plates, hatches, vents) beat the
# brick-coursed generated hull_a / hull_b on the models at TD; use them when present (32x32, same texel scale)
import shutil
CX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'codex', 'space')
for src, dst in (('hull_light', 'hull_a'), ('hull_dark', 'hull_b')):
    if os.path.exists(f'{CX}/{src}.png'): shutil.copyfile(f'{CX}/{src}.png', f'{OUT}/{dst}.png')
