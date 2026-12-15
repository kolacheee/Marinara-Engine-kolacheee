"""Mobility guides (r40): cane and wheelchair poses + props, prosthetic limb masks.
Props are built in 3D next to the posed mannequin so the guide shows where they go and which of their pixels sit in
front of the body. Prop silhouettes are drawn in a flat ORANGE placeholder that the image tool paints over.
  python mobility.py            -> out/mob-guide-*.png, out/mob-meta.json, out/mob-masks.npz
Sheets (4 cells of 48x96 art px at x8 on 1536x1024, like the body guides):
  cane-stand       front, side, back + one spare side cell
  cane-walk-side/front/back   4 frames (same phases as walk2)
  seat-stand       seated mannequin front, side, back (no chair) ; chair-stand = same with the chair
  seat-push-side/front/back   4 push frames, chair-push-* = same with the chair
Masks per cell: 'prop' (3D prop silhouette), 'front' (prop pixels nearer than the body), 'arm' (right forearm+hand),
'leg' (right shin+foot) for prosthetics."""
import numpy as np
import json, sys, os
from scipy import ndimage as ndi
from scipy.optimize import minimize
import render, model, guide_body as gb
from render import ramp
from PIL import Image

b = gb.b; BI = model.BI; J = model.J
ORANGE = 2
PAL = {1: ramp('#dfa878', .95), ORANGE: ramp('#f07c10', 1.0)}
R = np.array([-1, 1, 1.])                     # mirror a left-side joint to the right side

def hand_pos(G, s='R'):
    hp = np.array([J['hand'][0]*(-1 if s == 'R' else 1), J['hand'][1], J['hand'][2], 1.])
    return (G[BI['farm.'+s]]@hp)[:3]

def reach(pose, target, s='R', x0=None):
    """set uarm/farm of side s so the hand lands on target (world, after fk ground shift)"""
    def f(q):
        p = dict(pose); p['uarm.'+s] = (q[0], q[1], q[2]); p['farm.'+s] = (q[3], 0, 0)
        G = model.fk(p); e = hand_pos(G, s)-target
        return (e@e)*1e4 + 1e-4*((q[3]+20)**2) + 1e-3*q[2]**2 + (1e3*max(0, q[3]) ** 2)   # elbow bends forward only
    r = minimize(f, x0 if x0 is not None else [0, 0, 0, -20], method='Nelder-Mead', options=dict(xatol=.05, fatol=1e-6, maxiter=4000))
    p = dict(pose); q = r.x; p['uarm.'+s] = (q[0], q[1], q[2]); p['farm.'+s] = (q[3], 0, 0)
    return p, float(np.sqrt(r.fun/1e4))

# ---------- shapes ----------
def cyl(P, a, b_, r):
    return model.rcone(P, a, b_, r, r)
def tube(P, a, b_, r): return cyl(P, a, b_, r)
def torus(P, c, n, R_, r):
    """ring of radius R_ around centre c, axis n (unit), tube radius r"""
    q = np.stack([P[0]-c[0], P[1]-c[1], P[2]-c[2]], -1)
    h = q@np.asarray(n, float); rad = np.sqrt(np.maximum((q*q).sum(-1)-h*h, 0))
    return np.sqrt((rad-R_)**2+h*h)-r
def disc(P, c, n, R_, t):
    q = np.stack([P[0]-c[0], P[1]-c[1], P[2]-c[2]], -1)
    h = q@np.asarray(n, float); rad = np.sqrt(np.maximum((q*q).sum(-1)-h*h, 0))
    return np.maximum(rad-R_, np.abs(h)-t)
def box(P, c, hs):
    q = [np.abs(P[i]-c[i])-hs[i] for i in range(3)]
    o = np.sqrt(sum(np.maximum(x, 0)**2 for x in q)); return o + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0)

def prop_mesh(fn, lo, hi, res=.005):
    from skimage import measure
    lo = np.asarray(lo, float); hi = np.asarray(hi, float)
    ax = [np.arange(lo[i], hi[i], res) for i in range(3)]
    P = np.meshgrid(*ax, indexing='ij'); d = fn(P)
    v, f, _, _ = measure.marching_cubes(d.astype(np.float32), 0.0)
    v = v*res+lo
    return v, f.astype(np.int32), np.full(len(f), ORANGE, np.uint16)

# ---------- cane ----------
def cane_fn(hand, tip):
    top = hand+np.array([0, 0, .03])
    crook = top+np.array([0, -.05, .015])
    def f(P):
        d = tube(P, tuple(tip), tuple(top), .011)
        d = np.minimum(d, tube(P, tuple(top), tuple(crook), .012))
        return np.minimum(d, tube(P, tuple(crook), tuple(crook+np.array([0, -.012, -.035])), .011))
    return f

def cane_pose(base, ph=None):
    """right hand holds a cane planted forward and out; in the walk the cane swings with the LEFT leg"""
    if ph is None: hand, tip = np.array([-.205, -.105, .43]), np.array([-.215, -.12, .03])
    else:
        s = np.sin(2*np.pi*ph)
        hand = np.array([-.2, -.08-.07*s, .43]); tip = np.array([-.21, -.1-.07*s, .03])
        if s < -.5: tip = tip+np.array([0, 0, .03])      # lifted while it swings forward again
    p, err = reach(base, hand, 'R', [-10, -10, 0, -40])
    return p, hand, tip, err

# ---------- wheelchair ----------
HIPZ = .335            # seated hip height
WHR, WHX = .21, .2     # wheel radius and x of the wheel plane (r41: was .235/.215, rims sat too high and wide, the arms hunched the shoulders)
def seated(push=None):
    p = {'thigh.L': (-86, 0, 4), 'thigh.R': (-86, 0, -4), 'shin.L': (80, 0, 0), 'shin.R': (80, 0, 0),
         'foot.L': (6, 0, 0), 'foot.R': (6, 0, 0), 'spine': (-2, 0, 0), 'hips': (4, 0, 0)}
    return p

def chair_parts(hp):
    """hp = hip joint centre after seating. Wheels at the side of the hips, seat under the thighs, backrest behind."""
    x0, y0 = WHX, hp[1]+.01
    WR = WHR; wc = (0, y0, WR)
    sz = HIPZ-.06                        # seat top under the thighs
    parts = []
    for s in (1, -1):
        c = (s*x0, wc[1], wc[2]); n = (1, 0, 0)
        parts += [lambda P, c=c: torus(P, c, n, WR-.012, .014),                 # tyre
                  lambda P, c=(s*(x0+.022), wc[1], wc[2]): torus(P, c, n, WR-.04, .006),   # push rim
                  lambda P, c=c: disc(P, c, n, .035, .02)]                       # hub
        for k in range(6):                                                       # spokes
            a = k*np.pi/3+.3
            e = (c[0], c[1]+np.cos(a)*(WR-.02), c[2]+np.sin(a)*(WR-.02))
            parts.append(lambda P, c=c, e=e: tube(P, c, e, .004))
        fx = s*(x0-.04)
        parts += [lambda P, fx=fx: tube(P, (fx, y0+.06, sz-.01), (fx, y0-.28, sz-.01), .011),          # seat rail
                  lambda P, fx=fx: tube(P, (fx, y0+.075, sz-.02), (fx, y0+.1, sz+.36), .011),           # back post + handle
                  lambda P, fx=fx: tube(P, (fx, y0+.1, sz+.36), (fx, y0+.145, sz+.37), .012),
                  lambda P, fx=fx: tube(P, (fx, y0-.27, sz-.01), (fx, y0-.32, .06), .01),               # front leg to footrest
                  lambda P, fx=fx: tube(P, (fx, y0-.29, sz-.01), (fx, y0-.29, .06), .009),              # caster fork
                  lambda P, fx=fx: disc(P, (fx, y0-.29, .045), (1, 0, 0), .045, .012),                  # caster wheel
                  lambda P, fx=fx: box(P, (fx*.75, y0-.33, .05), (.07, .04, .008))]                    # footplate
    parts += [lambda P: box(P, (0, y0-.12, sz-.012), (x0-.04, .19, .012)),                               # seat sling
              lambda P: box(P, (0, y0+.085, sz+.2), (x0-.04, .012, .15))]                                # back sling
    return lambda P: np.min(np.stack([f(P) for f in parts]), 0)

def push_targets(ph, hp):
    """hands on the push rims: catch at the top-back, push forward and down, release, lift back"""
    WR = WHR; y0 = hp[1]+.01; x = WHX+.026
    ang = {0: 98, 1: 72, 2: 44, 3: None}[ph]           # degrees from the front horizontal, on the rim
    if ang is None: return np.array([x, y0+.02, WR+WR-.01])          # recovery: hand back above the rim
    a = np.radians(ang)
    return np.array([x, y0-np.cos(a)*(WR-.04), WR+np.sin(a)*(WR-.04)])

def lap_target(G, s):
    """resting hand: on top of the thigh, a little past its middle, slightly to the outside"""
    m = -1 if s == 'R' else 1
    def jw(bn, jn): v = np.array(J[jn], float); v[0] *= m; return (G[BI[bn]]@np.array([*v, 1.]))[:3]
    h, k = jw('thigh.'+s, 'hip'), jw('shin.'+s, 'kn')
    return .3*h+.7*k+np.array([m*.06, 0, .05])

def seat_world(p):
    """fk grounds the soles; lift the whole figure so the hips sit at HIPZ"""
    G = model.fk(p)
    hp = (G[BI['hips']]@np.array([*J['hips'], 1.]))[:3]
    S = np.eye(4); S[2, 3] = HIPZ-hp[2]+.04; S[1, 3] = .13 - hp[1]
    return np.stack([S@g for g in G])

def bone_codes():
    """per face: 3 = right forearm/hand, 4 = right shin/foot, else 1"""
    W = b['W']; f = b['f']
    def dom(bones): return W[:, [BI[x] for x in bones]].sum(1)[f].mean(1) > .5
    c = np.ones(len(f), np.uint16); c[dom(('farm.R',))] = 3; c[dom(('shin.R', 'foot.R'))] = 4
    return c

# ---------- render ----------
def render_cell(G, d, prop=None, hl=None):
    cam = render.camera(d)
    V = model.skin(b['v'], b['W'], G)
    bufs = [render.downsample(*render.render_layer(V, b['f'], b['fm'], cam))]
    bc = render.downsample(*render.render_layer(V, b['f'], BC, cam))[0]
    body_m = bufs[0][0] > 0
    pm = np.zeros(body_m.shape, bool); front = pm.copy()
    if prop is not None:
        v, f, fm = prop
        pb = render.downsample(*render.render_layer(v, f, fm, cam)); pm = pb[0] > 0
        bd = bufs[0][1]
        # outside the mannequin's silhouette compare with the NEAREST body pixel's depth (a drawn outfit is wider than the
        # mannequin, so a chair post beside the torso must stay behind it if it is behind the torso there)
        _, (iy, ix) = ndi.distance_transform_edt(~body_m, return_indices=True)
        front = pm & np.where(body_m, pb[1] < bd, pb[1] < bd[iy, ix] - .02)
        code, pd, pn = render.composite([bufs[0], pb])
    else: code, pd, pn = bufs[0]
    if hl:                                   # prosthetic guide: the limb to replace is shown in the orange placeholder
        code = code.copy(); code[(bc == {'arm': 3, 'leg': 4}[hl]) & ((code & 15) == 1)] = ORANGE
    def paint(code, pd, pn):
        tone, line = render.shade(code, pd, pn, d)
        m = (code & 15).astype(np.uint8)
        return render.colourise(m, tone, line, render.outline(m), PAL)
    img = paint(code, pd, pn); bare = paint(*bufs[0])
    ys = np.nonzero(img[..., 3].any(1))[0]; xs = np.nonzero(img[..., 3].any(0))[0]
    nx, ny, _ = render.project((G[BI['head']]@np.array([*model.PIVOT['head'], 1.]))[:3], cam)
    return img, bare, (int(round(nx)), int(round(ny))), dict(prop=pm, front=front, arm=(bc == 3), leg=(bc == 4)), (xs.min(), xs.max(), ys.min(), ys.max())

BC = None
def sheet(name, cells, out_meta, out_masks, dy=0, bare_name=None, fixdx=None, hl=None):
    """dy: lift the whole cell (art px, negative = up) so wide props near the camera stay inside it.
    bare_name: also write the same cells without the prop (same shifts, so the two sheets line up)"""
    sh = np.full((1024, 1536, 3), (255, 0, 255), np.uint8); out_meta[name] = []
    sh2 = sh.copy()
    if bare_name: out_meta[bare_name] = []
    for i, (G, d, prop) in enumerate(cells):
        img, bare, npx, masks, ext = render_cell(G, d, prop, hl)
        if dy:
            img = np.roll(img, dy, 0); bare = np.roll(bare, dy, 0); masks = {k: np.roll(v, dy, 0) for k, v in masks.items()}
            npx = (npx[0], npx[1]+dy); ext = (ext[0], ext[1], ext[2]+dy, ext[3]+dy)
        dx = 0
        if fixdx is not None and d in fixdx:
            dx = fixdx[d]; img = np.roll(img, dx, 1); bare = np.roll(bare, dx, 1); masks = {k: np.roll(v, dx, 1) for k, v in masks.items()}
            npx = (npx[0]+dx, npx[1]); ext = (ext[0]+dx, ext[1]+dx, ext[2], ext[3])
        elif ext[0] < 24 or ext[1] >= 72:     # keep wide props inside the cell by shifting the whole figure
            dx = int(round(48-(ext[0]+ext[1]+1)/2))
            img = np.roll(img, dx, 1); bare = np.roll(bare, dx, 1); masks = {k: np.roll(v, dx, 1) for k, v in masks.items()}; npx = (npx[0]+dx, npx[1])
            ext = (ext[0]+dx, ext[1]+dx, ext[2], ext[3])
        assert ext[0] >= 24 and ext[1] < 72 and ext[2] >= gb.YTOP and ext[3] < gb.YTOP+gb.WH, (name, i, d, ext)
        win = img[gb.YTOP:gb.YTOP+gb.WH, 24:72]
        rgb = np.where(win[..., 3:] > 0, win[..., :3], np.array([255, 0, 255], np.uint8))
        sh[gb.Y0:gb.Y0+gb.WH*gb.K, i*gb.WW*gb.K:(i+1)*gb.WW*gb.K] = np.kron(rgb, np.ones((gb.K, gb.K, 1), np.uint8))
        out_meta[name].append(npx)
        for k, v in masks.items(): out_masks[f'{name}/{i}/{k}'] = v[gb.YTOP:gb.YTOP+gb.WH, 24:72]
        if bare_name:
            w2 = bare[gb.YTOP:gb.YTOP+gb.WH, 24:72]
            sh2[gb.Y0:gb.Y0+gb.WH*gb.K, i*gb.WW*gb.K:(i+1)*gb.WW*gb.K] = np.kron(np.where(w2[..., 3:] > 0, w2[..., :3], np.array([255, 0, 255], np.uint8)), np.ones((gb.K, gb.K, 1), np.uint8))
            out_meta[bare_name].append(npx)
            for k in ('arm', 'leg'): out_masks[f'{bare_name}/{i}/{k}'] = masks[k][gb.YTOP:gb.YTOP+gb.WH, 24:72]
        print(name, i, d, 'ext', ext, 'shift', dx, {k: int(v.sum()) for k, v in masks.items()})
    Image.fromarray(sh).save(f'out/mob-guide-{name}.png')
    if bare_name: Image.fromarray(sh2).save(f'out/mob-guide-{bare_name}.png')

def prop_world(fn, lo, hi): return prop_mesh(fn, lo, hi)

if __name__ == '__main__':
    BC = bone_codes()
    only = sys.argv[1:]
    meta, masks = {}, {}
    PH = (2, 4, 6, 0)
    def want(n): return not only or any(n.startswith(o) for o in only)
    # cane
    if want('cane'):
        cs = []
        for d in ('front', 'side', 'back', 'side'):
            p, hand, tip, err = cane_pose(model.neutral()); G = model.fk(p)
            hand = hand_pos(G); cs.append((G, d, prop_world(cane_fn(hand, tip), (-.4, -.4, -.02), (0, .1, .6))))
        print('cane stand reach err', round(err, 4))
        sheet('cane-stand', cs, meta, masks)
        for d in ('side', 'front', 'back'):
            cells = []
            for k in PH:
                p, hand, tip, err = cane_pose(model.walk(k/8), k/8); G = model.fk(p); hand = hand_pos(G)
                print('cane walk', d, k, 'reach err', round(err, 4))
                cells.append((G, d, prop_world(cane_fn(hand, tip), (-.4, -.45, -.02), (0, .15, .6))))
            sheet(f'cane-walk-{d}', cells, meta, masks)
    # wheelchair
    if want('seat') or want('chair'):
        def seat_cells(dirs, phs, with_chair=True):
            cells = []
            for d, ph in zip(dirs, phs):
                p = seated(); G = seat_world(p)
                hp = (G[BI['hips']]@np.array([*J['hips'], 1.]))[:3]
                if ph is None: tR, tL = lap_target(G, 'R'), lap_target(G, 'L')       # at rest the hands lie on the thighs
                else: tR, tL = push_targets(ph, hp)*R, push_targets(ph, hp)
                # reach in the lifted frame: solve with fk, then correct for the lift
                # seat_world moves the figure up AND back (y), so the target must be taken back by the whole shift; the old
                # z-only correction put both hands ~13 cm behind the rim, which hunched the shoulders up to the chin
                lift = G[0][:3, 3]-model.fk(p)[0][:3, 3]
                p, e1 = reach(p, tR-lift, 'R', [-20, -20, 0, -40]); p, e2 = reach(p, tL-lift, 'L', [-20, 20, 0, -40])
                G = seat_world(p)
                hp = (G[BI['hips']]@np.array([*J['hips'], 1.]))[:3]
                print('seat', d, ph, 'reach err', round(e1, 4), round(e2, 4), 'hips', hp.round(3))
                prop = prop_world(chair_parts(hp), (-.32, -.5, -.01), (.32, .35, .75)) if with_chair else None
                cells.append((G, d, prop))
            return cells
        sheet('chair-stand', seat_cells(('front', 'side', 'back'), (None,)*3), meta, masks, -2, 'seat-stand', {'side': 5})
        for d in ('side', 'front', 'back'):
            sheet(f'chair-push-{d}', seat_cells((d,)*4, (0, 1, 2, 3)), meta, masks, -2, f'seat-push-{d}', {'side': 5})
    # prosthetics: limb masks on the existing stand / walk guides
    if want('limb'):
        for name, cells in gb.SHEETS.items():
            if name == 'idle': continue
            for hl in ('leg', 'arm'):
                sheet(f'{"peg" if hl == "leg" else "arm"}-{name}', [(model.fk(pose), d, None) for pose, d in cells], meta, masks, hl=hl)
    old = json.load(open('out/mob-meta.json')) if only and os.path.exists('out/mob-meta.json') else {}
    old.update(meta); json.dump(old, open('out/mob-meta.json', 'w'))
    if only:
        try: masks = {**dict(np.load('out/mob-masks.npz')), **masks}
        except FileNotFoundError: pass
    np.savez_compressed('out/mob-masks.npz', **masks)
