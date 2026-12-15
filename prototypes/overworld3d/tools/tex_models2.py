# Model textures for non-medieval settlement styles (32x32 / 64x64 pixel art, into assets/m):
# eastern grey roof tiles and grey brick; post-apocalyptic corrugated sheet (rusty / grey), concrete, rust.
import sys, numpy as np
from PIL import Image
OUT = sys.argv[1]
def ramp(base, n=7, step=.12):
    b = np.array(base, float); return np.array([np.clip(b * (1 + step * (i - n // 2)), 0, 255) for i in range(n)], np.uint8)
def save(name, im): Image.fromarray(im).save(f'{OUT}/m/{name}.png')
r = np.random.RandomState(7)
# eastern roof tiles: rows of half-round channels (vertical), a dark gap under each course
def etile(base, W=32, H=32):
    R = ramp(base); im = np.zeros((H, W, 3), np.uint8)
    for y in range(H):
        for x in range(W):
            cx = x % 4; k = [2, 4, 5, 3][cx]; row = y % 6
            if row == 5: k = 0
            elif row == 0: k = min(6, k + 1)
            if r.rand() < .04: k = max(0, k - 1)
            im[y, x] = R[k]
    return im
save('roof_etile', etile((92, 96, 104)))
save('roof_etile_green', etile((70, 110, 96)))
def brick(base, bw=6, bh=3, W=32, H=32, mortar=None):
    R = ramp(base, step=.08); im = np.zeros((H, W, 3), np.uint8); im[:] = R[1] if mortar is None else mortar
    for row in range(H // bh):
        off = (bw // 2) * (row % 2)
        for col in range(-1, W // bw + 1):
            k = r.choice([2, 3, 3, 4, 5])
            for y in range(bh - 1):
                for x in range(bw - 1): im[(row * bh + y) % H, (col * bw + off + x) % W] = R[k]
    return im
save('roof_etile_dark', etile((66, 68, 76)))
save('greybrick', brick((128, 128, 130)))
# corrugated sheet: vertical ridges, rust blotches, rivet rows
def corrugated(base, rust, W=32, H=32, rustiness=.5):
    R = ramp(base, step=.1); Q = ramp(rust, step=.12); im = np.zeros((H, W, 3), np.uint8)
    yy, xx = np.mgrid[0:H, 0:W]
    n = sum(np.roll(np.roll(r.rand(H // 4 + 1, W // 4 + 1).repeat(4, 0).repeat(4, 1)[:H, :W], s, 0), s, 1) for s in (0, 2)) / 2
    for y in range(H):
        for x in range(W):
            k = [2, 4, 5, 4, 3, 1][x % 6]
            c = Q[k] if n[y, x] < rustiness else R[k]
            if y % 16 == 0 and x % 6 == 2: c = R[0]
            im[y, x] = c
    return im
save('corr_rust', corrugated((150, 96, 64), (118, 62, 36), rustiness=.75))
save('corr_grey', corrugated((150, 152, 150), (128, 80, 48), rustiness=.35))
save('corr_blue', corrugated((80, 108, 128), (120, 70, 44), rustiness=.4))
# concrete: big panels, stains running down, cracks
def concrete(base, W=64, H=64):
    R = ramp(base, step=.06); im = np.zeros((H, W, 3), np.uint8); im[:] = R[3]
    for y in range(H):
        for x in range(W):
            k = 3 + (1 if r.rand() < .15 else 0) - (1 if r.rand() < .12 else 0)
            if x % 32 == 0 or y % 21 == 0: k = 1
            im[y, x] = R[k]
    for _ in range(9):  # stains
        x = r.randint(W); y0 = r.randint(H); L = r.randint(6, 20)
        for y in range(y0, min(H, y0 + L)): im[y, x] = R[2]; im[y, (x + 1) % W] = R[2] if r.rand() < .5 else im[y, (x + 1) % W]
    for _ in range(4):  # cracks
        x, y = r.randint(W), r.randint(H)
        for _ in range(10): im[y % H, x % W] = R[0]; x += r.choice([-1, 0, 1]); y += 1
    return im
save('concrete', concrete((150, 146, 138)))
save('concrete_dark', concrete((104, 102, 98)))
