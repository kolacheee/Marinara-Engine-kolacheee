"""Ray-cast posed layer meshes to sub-pixel buffers, then pixel-art post."""
import bpy  # noqa (loads mathutils)
from mathutils.bvhtree import BVHTree
import numpy as np, colorsys
from scipy import ndimage as ndi
import model

W, H, SS, PPU = 96, 128, 4, 76
CX, BASE = 48, 121
ELEV = np.radians(10)
HDIR = {'front': (0, 1, 0), 'side': (1, 0, 0), 'back': (0, -1, 0)}

def camera(d):
    h = np.array(HDIR[d], float)
    f = h*np.cos(ELEV)+np.array([0, 0, -1.])*np.sin(ELEV)
    u = h*np.sin(ELEV)+np.array([0, 0, 1.])*np.cos(ELEV)
    r = np.cross(f, u)
    return f, u, r

def project(p, cam):
    f, u, r = cam
    return CX+(p@r)*PPU, BASE-(p@u)*PPU, p@f

def render_layer(v, faces, fm, cam):
    """-> mat (H*SS,W*SS) uint8, depth f32, normal(cam space) f32"""
    f, u, r = cam
    hs, ws, pp = H*SS, W*SS, PPU*SS
    mat = np.zeros((hs, ws), np.uint16); dep = np.full((hs, ws), 1e9, np.float32)
    idx = np.full((hs, ws), -1, np.int32)
    bvh = BVHTree.FromPolygons(v.tolist(), faces.tolist(), all_triangles=True)
    sx = v@r*pp+CX*SS; sy = BASE*SS-v@u*pp
    x0, x1 = max(0, int(sx.min())-1), min(ws, int(sx.max())+2)
    y0, y1 = max(0, int(sy.min())-1), min(hs, int(sy.max())+2)
    fd = tuple(f); rc = bvh.ray_cast
    base = -f*5.0
    for j in range(y0, y1):
        oy = base+u*((BASE*SS-(j+.5))/pp)
        for i in range(x0, x1):
            o = oy+r*((i+.5-CX*SS)/pp)
            hit = rc((o[0], o[1], o[2]), fd, 20.0)
            if hit[0] is not None:
                idx[j, i] = hit[2]; dep[j, i] = hit[3]-5.0
    # smooth normals
    fn = np.cross(v[faces[:, 1]]-v[faces[:, 0]], v[faces[:, 2]]-v[faces[:, 0]])
    vn = np.zeros_like(v)
    for k in range(3): np.add.at(vn, faces[:, k], fn)
    vn /= (np.linalg.norm(vn, axis=1, keepdims=True)+1e-12)
    nrm = np.zeros((hs, ws, 3), np.float32)
    m = idx >= 0
    n = vn[faces[idx[m]]].mean(1)
    n /= (np.linalg.norm(n, axis=1, keepdims=True)+1e-12)
    nrm[m] = np.stack([n@r, n@u, -(n@f)], 1)
    mat[m] = fm[idx[m]]
    return mat, dep, nrm

def composite(bufs):
    mat, dep, nrm = [b.copy() for b in bufs[0]]
    for m2, d2, n2 in bufs[1:]:
        w = d2 < dep
        mat[w] = m2[w]; dep[w] = d2[w]; nrm[w] = n2[w]
    return mat, dep, nrm

def light(d):
    l = np.array([.42, .6, .68] if d == 'side' else [-.42, .6, .68]); return l/np.linalg.norm(l)

def downsample(mat, dep, nrm):
    """4x4 blocks -> per pixel: mat (mode), depth, lit intensity"""
    b = mat.reshape(H, SS, W, SS).transpose(0, 2, 1, 3).reshape(H, W, SS*SS)
    d = dep.reshape(H, SS, W, SS).transpose(0, 2, 1, 3).reshape(H, W, SS*SS)
    n = nrm.reshape(H, SS, W, SS, 3).transpose(0, 2, 1, 3, 4).reshape(H, W, SS*SS, 3)
    cov = (b > 0).mean(2)
    counts = (b[..., :, None] == b[..., None, :]).sum(3)*(b > 0)
    pm = np.take_along_axis(b, counts.argmax(2)[..., None], 2)[..., 0]
    filled = cov >= .5
    pm = np.where(filled, pm, 0).astype(np.uint16)
    sel = (b == pm[:, :, None]) & filled[:, :, None]
    cnt = np.maximum(sel.sum(2), 1)
    pd = np.where(filled, (np.where(sel, d, 0)).sum(2)/cnt, 1e9)
    pn = (n*sel[..., None]).sum(2)/cnt[..., None]
    pn /= (np.linalg.norm(pn, axis=2, keepdims=True)+1e-9)
    return pm, pd.astype(np.float32), pn

def clean_mask(pm):
    """drop orphan pixels / fill pinholes"""
    f = pm > 0
    nb = ndi.convolve(f.astype(int), [[0, 1, 0], [1, 0, 1], [0, 1, 0]], mode='constant')
    pm = pm.copy(); pm[f & (nb <= 1) & (ndi.convolve(f.astype(int), np.ones((3, 3)), mode='constant') <= 2)] = 0
    return pm

def mode_fix(lab, valid, group=None, iters=1):
    """replace pixels with no 4-neighbour of the same label by the commonest neighbour label"""
    lab = lab.copy()
    for _ in range(iters):
        same = np.zeros(lab.shape, int)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            sh = np.roll(lab, (dy, dx), (0, 1)); vs = np.roll(valid, (dy, dx), (0, 1))
            ok = vs & (sh == lab)
            if group is not None: ok &= np.roll(group, (dy, dx), (0, 1)) == group
            same += ok
        lone = valid & (same == 0)
        ys, xs = np.nonzero(lone)
        for y, x in zip(ys, xs):
            c = {}
            for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
                yy, xx = y+dy, x+dx
                if 0 <= yy < lab.shape[0] and 0 <= xx < lab.shape[1] and valid[yy, xx]:
                    if group is not None and group[yy, xx] != group[y, x]: continue
                    c[lab[yy, xx]] = c.get(lab[yy, xx], 0)+1
            if c: lab[y, x] = max(c, key=c.get)
    return lab

TH = (-.18, .30, .86)   # tone thresholds on lit value

def shade(code, pd, pn, d):
    """-> tone 0..3 per pixel, line mask"""
    pm = code & 15; side = (code >> 4) & 3; sub = code >> 6
    filled = pm > 0
    lit = pn@light(d)
    lit = lit+.12*pn[..., 1]              # sky term
    lit = np.where(pm == 1, lit*.6+.3, lit)   # flatter skin
    tone = np.digitize(lit, TH).astype(np.int8)   # 0..3
    tone = np.where(np.isin(pm, (7, 8)), np.minimum(tone+(lit > .1), 3), tone)
    tone = mode_fix(tone, filled, pm, 2)
    # far-side limbs one tone down in the side view
    if d == 'side': tone = np.where(side == 1, np.maximum(tone-1, 0), tone)
    # creases between parts of the same material (hair locks, curls, collar): darker on the farther pixel
    cre = np.zeros_like(filled)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        ns = np.roll(sub, (dy, dx), (0, 1)); nm = np.roll(pm, (dy, dx), (0, 1)); nd = np.roll(pd, (dy, dx), (0, 1))
        diff = filled & (nm == pm) & (ns != sub)
        cre |= diff & np.where(pm == 2, pd > nd+.014, (pd > nd+.004) | ((np.abs(pd-nd) <= .004) & (dy+dx < 0)))
    tone = np.where(cre, np.maximum(tone-1, 0), tone)
    # cast shadow: a much nearer surface above drops one tone
    sh = np.zeros_like(filled)
    sx = 1 if d == 'side' else -1
    for dy, dx in ((-1, 0), (-1, sx), (-2, 0)):
        nd = np.roll(pd, (-dy, -dx), (0, 1)); nf = np.roll(filled, (-dy, -dx), (0, 1))
        sh |= filled & nf & (pd-nd > .035)
    tone = np.where(sh & ~cre, np.maximum(tone-1, 0), tone)
    # inner lines: farther side of a depth step, and between left/right limbs that touch
    line = np.zeros_like(filled)
    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
        nd = np.roll(pd, (dy, dx), (0, 1)); nf = np.roll(filled, (dy, dx), (0, 1)); nsd = np.roll(side, (dy, dx), (0, 1))
        line |= filled & nf & (pd-nd > .055)
        lr = filled & nf & (side > 0) & (nsd > 0) & (side != nsd)
        line |= lr & ((pd > nd+.002) | ((np.abs(pd-nd) <= .002) & (dy+dx < 0)))
    nb = ndi.convolve(line.astype(int), np.ones((3, 3)), mode='constant')-line
    line &= nb >= 1
    return tone, line

def outline(pm):
    filled = pm > 0
    om = np.zeros_like(pm)
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        sh = np.roll(pm, (dy, dx), (0, 1))
        om = np.where((~filled) & (om == 0) & (sh > 0), sh, om)
    return om

# ---------- palettes ----------
def ramp(hexc, sat=1.0):
    """base colour (tone 2) -> [outline, t0, t1, t2, t3]"""
    r, g, b = [int(hexc[i:i+2], 16)/255 for i in (1, 3, 5)]
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    def toward(h, target, amt):
        d = ((target-h+.5) % 1)-.5
        return (h+d*amt) % 1
    cool, warm = .72, .12
    spec = [(.22, .22, 1.05), (.2, .5, 1.12), (.11, .74, 1.08), (0, 1, 1), (.16, 1.22, .72)]
    out = []
    for i, (hs, vs, ss) in enumerate(spec):
        hh = toward(h, warm if i == 4 else cool, hs) if i != 3 else h
        vv = min(1, v*vs if i != 4 else v+(1-v)*.42)
        s2 = min(1, s*ss*sat)
        out.append(tuple(int(round(c*255)) for c in colorsys.hsv_to_rgb(hh, s2, vv)))
    return out

def colourise(pm, tone, line, om, pal):
    """pal: {mat: ramp}"""
    img = np.zeros((H, W, 4), np.uint8)
    for m, rp in pal.items():
        for t in range(4):
            img[(pm == m) & (tone == t) & ~line] = (*rp[t+1], 255)
        img[(pm == m) & line] = (*rp[1], 255)
        img[om == m] = (*rp[0], 255)
    return img

EYE_F = ["LL", "IP", "IP"]
def mix(a, b, t): return tuple(int(round(a[i]*(1-t)+b[i]*t)) for i in range(3))

def stamp_face(img, pm, pd, G, cam, d, pal, eye_rgb, style=0):
    """2D face on skin pixels only: lashes, white, iris with glint, pupil, brows, nose, mouth, blush."""
    head = G[model.BI['head']]
    sk = pal[1]; hr = pal[2]
    dark = (34, 24, 34); white = (250, 247, 242)
    iris = eye_rgb; iris_l = mix(eye_rgb, (255, 255, 255), .45); iris_d = mix(eye_rgb, dark, .45)
    brow = mix(hr[1], dark, .35)
    blush = mix(sk[3], (226, 96, 92), .4)
    lip = mix(sk[1], (150, 50, 60), .45)
    def P(name):
        p = (head@np.array([*model.ANCH[name], 1.]))[:3]
        x, y, z = project(p, cam)
        return int(np.floor(x)), int(np.floor(y)), z
    def put(x, y, c):
        if 0 <= x < W and 0 <= y < H and pm[y, x] == 1: img[y, x] = (*c, 255)
    def vis(x, y, z): return 0 <= x < W and 0 <= y < H and z < pd[y, x]+.06
    tall = style == 0
    if d == 'front':
        for nm in ('eyeL', 'eyeR'):
            x, y, z = P(nm)
            if not vis(x, y, z): continue
            o = 1 if x >= CX else -1          # outward direction on screen
            ci, cm, co = x-o, x, x+o          # inner, mid, outer column
            top = y-2 if tall else y-1
            for c in (ci, cm, co): put(c, top, dark)          # upper lash
            put(co+o, top+1, dark)                             # lash wing
            rows = (y-1, y) if tall else (y,)
            for k, yy in enumerate(rows):
                put(ci, yy, white); put(cm, yy, iris_l if k == 0 else iris); put(co, yy, dark)
            put(ci, y+1, sk[2]); put(cm, y+1, iris_d); put(co, y+1, sk[2])
            for c in (ci, cm, co): put(c, top-2, brow)
            put(co+o, top-1, brow)
            put(co, y+3, blush); put(co+o, y+3, blush)
        x, y, z = P('nose')
        put(x, y, sk[2]); put(x-1, y-1, sk[4])
        x, y, z = P('mouth')
        put(x-1, y, lip); put(x, y, lip); put(x+1, y, lip); put(x, y+1, sk[4])
    elif d == 'side':
        x, y, z = P('eyeSide')
        if vis(x, y, z):
            top = y-2 if tall else y-1
            for c in (x-1, x, x+1): put(c, top, dark)
            put(x-2, top+1, dark)
            rows = (y-1, y) if tall else (y,)
            for k, yy in enumerate(rows):
                put(x-1, yy, dark); put(x, yy, iris_l if k == 0 else iris); put(x+1, yy, white)
            put(x, y+1, iris_d)
            for c in (x-1, x, x+1): put(c, top-2, brow)
            put(x-2, y+3, blush); put(x-1, y+3, blush)
        x, y, z = P('mouthSide')
        put(x+2, y, lip); put(x+3, y, lip)
    return img

def frame(bufs, G, d, pal, eye_rgb, style=0):
    cam = camera(d)
    code, pd, pn = downsample(*composite(bufs))
    code = clean_mask(code)
    code = mode_fix(code, code > 0)
    tone, line = shade(code, pd, pn, d)
    pm = (code & 15).astype(np.uint8)
    om = outline(pm)
    img = colourise(pm, tone, line, om, pal)
    return stamp_face(img, pm, pd, G, cam, d, pal, eye_rgb, style)
