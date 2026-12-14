"""3D character model: SDF parts -> meshes (layers) with skin weights."""
import numpy as np
from skimage import measure

RES = 0.006
LO = np.array([-0.46, -0.36, -0.04]); HI = np.array([0.46, 0.44, 1.26])

# ---------- SDF primitives (P = (X,Y,Z) arrays) ----------
def ell(P, c, r):
    x, y, z = (P[0]-c[0])/r[0], (P[1]-c[1])/r[1], (P[2]-c[2])/r[2]
    k0 = np.sqrt(x*x+y*y+z*z)
    k1 = np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2)+1e-9
    return k0*(k0-1.0)/k1

def sph(P, c, r):
    return np.sqrt((P[0]-c[0])**2+(P[1]-c[1])**2+(P[2]-c[2])**2)-r

def rcone(P, a, b, ra, rb):
    a = np.asarray(a, float); b = np.asarray(b, float)
    ab = b-a; L2 = float(ab@ab)+1e-12
    t = ((P[0]-a[0])*ab[0]+(P[1]-a[1])*ab[1]+(P[2]-a[2])*ab[2])/L2
    t = np.clip(t, 0, 1)
    dx = P[0]-(a[0]+ab[0]*t); dy = P[1]-(a[1]+ab[1]*t); dz = P[2]-(a[2]+ab[2]*t)
    return np.sqrt(dx*dx+dy*dy+dz*dz)-(ra+(rb-ra)*t)

def smin(a, b, k):
    h = np.clip(0.5+0.5*(b-a)/k, 0, 1)
    return b*(1-h)+a*h-k*h*(1-h)

def smins(ds, k):
    d = ds[0]
    for e in ds[1:]:
        d = smin(d, e, k)
    return d

def chain(P, pts, radii, k=0.02):
    return smins([rcone(P, pts[i], pts[i+1], radii[i], radii[i+1]) for i in range(len(pts)-1)], k)

def smax(a, b, k): return -smin(-a, -b, k)

def scaled(P, sy=1.0, y0=0.0):
    return (P[0], (P[1]-y0)/sy, P[2])

# ---------- joints (r26 proportions: ~4.2 heads to the skull top, slim adult) ----------
J = dict(hips=(0, 0, .5), spine=(0, 0, .56), neck=(0, .004, .79),
         sh=(.12, 0, .715), el=(.162, 0, .58), wr=(.19, -.012, .462), hand=(.198, -.02, .418),
         hip=(.056, 0, .47), kn=(.068, -.006, .265), an=(.08, 0, .05), toe=(.092, -.088, .026))
def M(p, s): return (p[0]*s, p[1], p[2])

# head authored in "old head space" (neck (0,.005,.70), skull centre z .85), then scaled onto the body
HS = .7; HN_OLD = np.array([0, .005, .70]); HN = np.array(J['neck'])
def hx(P): return tuple((P[i]-HN[i])/HS+HN_OLD[i] for i in range(3))
def hpt(p): return tuple((np.asarray(p, float)-HN_OLD)*HS+HN)
def inhead(fn): return lambda P: fn(hx(P))*HS

# ---------- body ----------
def torso(P):
    d = smin(ell(P, (0, 0, .665), (.102, .066, .08)), ell(P, (0, .003, .51), (.09, .068, .07)), .06)
    return d
def pelvis(P): return ell(P, (0, .003, .51), (.092, .07, .07))
def neck(P): return rcone(P, (0, .006, .72), (0, .004, .815), .03, .027)
def skull(P): return smin(ell(P, (0, 0, .855), (.143, .155, .152)), ell(P, (0, -.035, .765), (.088, .1, .088)), .06)
def _head(P):
    d = skull(P)
    d = smin(d, sph(P, (0, -.163, .806), .021), .02)          # nose
    for s in (1, -1):
        d = smin(d, ell(P, (.148*s, .012, .825), (.02, .034, .044)), .012)  # ears
    return d
head = inhead(_head)
def uarm(P, s): return rcone(P, M(J['sh'], s), M(J['el'], s), .035, .029)
def farm(P, s): return rcone(P, M(J['el'], s), M(J['wr'], s), .029, .024)
def hand(P, s): return ell(P, M(J['hand'], s), (.025, .03, .04))
def thigh(P, s): return rcone(P, M(J['hip'], s), M(J['kn'], s), .05, .036)
def shin(P, s): return rcone(P, M(J['kn'], s), M(J['an'], s), .036, .025)
def foot(P, s): return rcone(P, M((.08, .012, .028), s), M(J['toe'], s), .027, .023)
def arm(P, s): return smin(smin(uarm(P, s), farm(P, s), .012), hand(P, s), .015)
def leg(P, s): return smin(smin(thigh(P, s), shin(P, s), .015), foot(P, s), .015)

def body(P):
    d = smin(torso(P), neck(P), .025)
    d = smin(d, head(P), .02)
    for s in (1, -1):
        d = smin(d, arm(P, s), .025)
        d = smin(d, leg(P, s), .025)
    return d

# ---------- shared clothes ----------
SKIN, HAIR, C1, C2, ACC, LEA, MET, WHT = 1, 2, 3, 4, 5, 6, 7, 8
WAIST = .555

def trousers(P):
    d = smin(smin(leg(P, 1), leg(P, -1), .01), pelvis(P), .025)-.01
    return np.maximum(d, P[2]-.56)
def boots(P, top=.2, cuff=.017):
    ds = []
    for s in (1, -1):
        b = smin(shin(P, s), foot(P, s), .02)-.011
        b = np.maximum(b, P[2]-top)
        c = np.maximum(shin(P, s)-cuff, np.abs(P[2]-(top-.012))-.02)
        ds.append(np.minimum(b, c))
    return np.maximum(np.minimum(ds[0], ds[1]), -.012-P[2])
def sleeves(P, infl=.011):
    ds = [smin(uarm(P, s), farm(P, s), .015)-infl for s in (1, -1)]
    return np.minimum(ds[0], ds[1])
def band(P, z, h, infl): return np.maximum(torso(P)-infl, np.abs(P[2]-z)-h)
def wrist(P, z, h, infl):
    ds = [np.maximum(farm(P, s)-infl, np.abs(P[2]-z)-h) for s in (1, -1)]
    return np.minimum(ds[0], ds[1])
def skirt(P, z0, z1, r0, r1, sy=.8, folds=0, n=7):
    Ps = scaled(P, sy, .004)
    f = folds*np.cos(np.arctan2(P[0], P[1])*n)*np.clip((z0-.04-P[2])/.15, 0, 1) if folds else 0
    return smax(rcone(Ps, (0, 0, z0), (0, 0, z1), r0, r1)+f, (z1-.008)-P[2], .025)

def outfit_ranger():
    """Thigh-length tunic with trim, belt and buckle, baldric, pouch, hanging sash, scarf, knee cape,
    one leather shoulder guard, bracers, trousers, cuffed boots."""
    def tunic(P):
        d = smin(torso(P)-.012, sleeves(P, .011), .015)
        return smin(d, skirt(P, WAIST, .43, .082, .128, .8, .006), .015)
    def scarf(P):
        d = ell(P, (0, .004, .742), (.082, .074, .034))
        return smin(d, ell(P, (.028, -.07, .712), (.028, .02, .04)), .012)
    def cape(P):
        y0 = .092+(0.74-P[2])*.11+.018*np.cos(P[0]*52)*np.clip((.68-P[2])/.3, 0, 1)
        Ps = (P[0], (P[1]-y0)/.24, P[2])
        d = rcone(Ps, (0, 0, .715), (0, 0, .29), .095, .19)
        return smax(d, .275+.012*np.cos(P[0]*52)-P[2], .03)
    return [('trousers', C2, trousers), ('boots', LEA, lambda P: boots(P, .17)),
            ('tunic', C1, tunic), ('belt', LEA, lambda P: band(P, .55, .014, .024)),
            ('buckle', MET, lambda P: ell(P, (0, -.092, .55), (.02, .016, .02))),
            ('mantle', ACC, scarf), ('cape', ACC, cape),
            ('trim', WHT, lambda P: np.maximum(tunic(P)-.003, P[2]-.452)),
            ('strap', LEA, lambda P: np.maximum(torso(P)-.02, np.maximum(np.abs((P[0]*.8+(P[2]-.645))*.78)-.012, .56-P[2]))),
            ('pouch', LEA, lambda P: ell(P, (-.09, -.045, .5), (.032, .03, .038))),
            ('pouchclasp', MET, lambda P: sph(P, (-.096, -.076, .505), .011)),
            ('sash', ACC, lambda P: ell(P, (.062, -.062, .47), (.036, .02, .075))),
            ('guard', LEA, lambda P: ell(P, (.126, 0, .722), (.05, .05, .034))),
            ('guardrim', MET, lambda P: np.maximum(ell(P, (.128, 0, .722), (.054, .054, .036)), np.abs(P[2]-.708)-.007)),
            ('bracers', LEA, lambda P: wrist(P, .5, .034, .014))]

def outfit_coat():
    """Long flared coat split at the front, high collar, cravat, lapels, two rows of buttons,
    sash with a hanging end, big turned cuffs, hem trim, trousers, boots."""
    def coat(P):
        d = smin(torso(P)-.016, sleeves(P, .013), .015)
        sk = skirt(P, WAIST+.01, .2, .09, .19, .82, .011)
        split = np.maximum(np.abs(P[0])-(.006+(.53-P[2])*.17), P[1]+.02)
        split = np.maximum(split, P[2]-.525)
        return smin(d, np.maximum(sk, -split), .015)
    def collar(P):
        d = rcone(P, (0, .01, .73), (0, .018, .795), .055, .074)
        d = np.maximum(d, -(rcone(P, (0, .0, .73), (0, -.01, .83), .04, .064)))
        return np.maximum(d, -np.maximum(np.abs(P[0])-.024, P[1]+.02))
    def lapel(P):
        d = np.maximum(torso(P)-.021, np.maximum(np.abs(P[0])-(.02+(P[2]-.56)*.22), P[1]+.03))
        return np.maximum(d, .565-P[2])
    def buttons(P):
        ds = [sph(P, (x, -.082-.004*(k == 1), z), .011) for x in (.03, -.03) for k, z in enumerate((.655, .61))]
        return np.minimum(np.minimum(ds[0], ds[1]), np.minimum(ds[2], ds[3]))
    return [('trousers', C2, trousers), ('boots', LEA, lambda P: boots(P, .14)),
            ('coat', C1, coat), ('collar', C1, collar), ('cuffs', WHT, lambda P: wrist(P, .487, .026, .022)),
            ('lapel', ACC, lapel),
            ('cravat', WHT, lambda P: ell(P, (0, -.066, .71), (.036, .024, .04))),
            ('sash', ACC, lambda P: band(P, .56, .02, .026)),
            ('sashend', ACC, lambda P: ell(P, (-.07, -.07, .475), (.03, .018, .08))),
            ('hem', ACC, lambda P: np.maximum(coat(P)-.003, P[2]-.232)),
            ('buttons', MET, buttons)]

# ---------- hair (old head space) ----------
def hair_cap(P, infl=.024, line=.815, slope=.55):
    d = ell(P, (0, .004, .85), (.148+infl, .155+infl, .158+infl))
    return np.maximum(d, (line-slope*P[1])-P[2])

def locks_parts(cap, locks, k=.02, extra=()):
    parts = [('hair_cap', HAIR, inhead(cap))]
    for i, (pts, rr) in enumerate(locks):
        parts.append(('hair_%d' % i, HAIR, inhead(lambda P, pts=pts, rr=rr: chain(P, pts, rr, k))))
    return parts+list(extra)

def hair_spiky():
    """Short wind-swept hair: pointed locks flowing from a left parting up and over to the right."""
    locks = [
        ([(-.07, -.06, .99), (.0, -.17, 1.0), (.1, -.205, .955), (.165, -.175, .895)], [.07, .062, .04, .008]),  # fringe sweep
        ([(-.02, -.08, 1.0), (.06, -.19, .99), (.07, -.2, .9)], [.06, .045, .008]),                           # mid fringe tip
        ([(-.1, -.05, .97), (-.15, -.14, .95), (-.165, -.15, .885)], [.055, .042, .008]),                     # left fringe
        ([(-.02, .0, 1.03), (.09, -.03, 1.1), (.2, -.03, 1.13), (.3, .0, 1.12)], [.08, .07, .045, .006]),      # crown spike R
        ([(.06, .04, 1.0), (.2, .06, 1.02), (.31, .1, .97)], [.075, .055, .006]),                             # side spike R
        ([(0, .08, 1.02), (.06, .17, 1.13), (.12, .27, 1.17)], [.08, .06, .006]),                             # back crown
        ([(-.07, .03, 1.02), (-.12, .05, 1.14), (-.18, .1, 1.22)], [.075, .055, .006]),                       # cowlick
        ([(-.12, .06, .95), (-.23, .1, .98), (-.3, .16, .94)], [.065, .045, .006]),                           # side spike L
        ([(.1, .12, .9), (.19, .22, .88), (.23, .3, .8)], [.065, .045, .006]),                                # back R
        ([(-.1, .13, .88), (-.17, .24, .84), (-.19, .3, .74)], [.06, .042, .006]),                            # back L
        ([(0, .15, .86), (.02, .26, .78), (.0, .3, .68)], [.065, .045, .006]),                                # nape
        ([(.15, .0, .9), (.185, -.02, .82), (.18, -.02, .75)], [.04, .032, .008]),                            # sideburn R
        ([(-.15, .0, .9), (-.18, -.02, .83), (-.175, -.02, .77)], [.04, .03, .008]),                          # sideburn L
    ]
    return locks_parts(lambda P: hair_cap(P, .034, .8), locks)

def hair_pony():
    """Long hair: parted fringe in strands, long side locks, high ponytail swept to one side, with a tie."""
    locks = []
    for s in (1, -1):
        locks.append(([(.13*s, -.03, .95), (.18*s, -.035, .84), (.185*s, -.03, .70), (.165*s, -.03, .56)], [.05, .046, .036, .012]))
        locks.append(([(.02*s, -.10, 1.0), (.09*s, -.17, .97), (.14*s, -.16, .9)], [.06, .05, .016]))
        locks.append(([(.07*s, -.06, 1.0), (.15*s, -.12, .95), (.175*s, -.1, .86)], [.055, .045, .014]))
        locks.append(([(.1*s, .1, .95), (.15*s, .16, .82), (.13*s, .17, .7)], [.06, .05, .014]))     # back sides
    # ponytail: three strands, swept toward +x
    for dx, dz, r in ((0, 0, 1.0), (.05, -.03, .8), (-.04, -.05, .75)):
        locks.append(([(0, .12, .99), (.05+dx, .2, 1.03), (.14+dx, .25, .96+dz), (.2+dx, .25, .8+dz), (.2+dx, .22, .64+dz), (.17+dx, .2, .54+dz)],
                      [.045*r, .06*r, .068*r, .06*r, .042*r, .008]))
    tie = ('tie', ACC, inhead(lambda P: ell(P, (.02, .15, 1.0), (.07, .055, .06))))
    return locks_parts(lambda P: hair_cap(P, .03, .785, .5), locks, extra=[tie])

def hair_curls():
    """Big voluminous curls to the jaw, each curl its own lump."""
    rng = np.random.default_rng(7)
    parts = [('hair_cap', HAIR, inhead(lambda P: hair_cap(P, .03, .785, .5)))]
    n = 60; cs = []
    for i in range(n):
        z = 1-2*(i+.5)/n; r = np.sqrt(1-z*z); th = i*2.399963
        d = np.array([r*np.cos(th), r*np.sin(th), z])
        if d[1] < -.45 and d[2] < .35: continue
        if d[2] < -.7: continue
        c = np.array([0, .012, .875])+d*np.array([.19, .195, .18])
        if d[2] < 0: c[2] -= .07*(-d[2])
        cs.append((c, rng.uniform(.062, .082)))
    for s in (1, -1):
        cs.append(((.075*s, -.15, .94), .06)); cs.append(((.15*s, -.06, .9), .055))
    cs.append(((0, -.155, .965), .055))
    for i, (c, r) in enumerate(cs):
        parts.append(('hair_%d' % i, HAIR, inhead(lambda P, c=c, r=r: sph(P, c, r))))
    return parts

# ---------- meshing ----------
def grid():
    xs = np.arange(LO[0], HI[0], RES, dtype=np.float32)
    ys = np.arange(LO[1], HI[1], RES, dtype=np.float32)
    zs = np.arange(LO[2], HI[2], RES, dtype=np.float32)
    return np.meshgrid(xs, ys, zs, indexing='ij')

_G = None
def mesh_layer(parts):
    """parts: [(name, mat, fn)] -> verts, faces, face_mat, vert_part"""
    global _G
    if _G is None: _G = grid()
    P = _G
    d = None
    for _, _, fn in parts:
        e = fn(P).astype(np.float32)
        d = e if d is None else np.minimum(d, e)
    v, f, _, _ = measure.marching_cubes(d, 0.0)
    v = v*RES+LO
    f = f.copy()
    # material per face / part per vertex by nearest part sdf
    cen = v[f].mean(1)
    def which(pts):
        Pp = (pts[:, 0], pts[:, 1], pts[:, 2])
        return np.argmin(np.stack([fn(Pp) for _, _, fn in parts]), 0)
    fp = which(cen)
    mats = np.array([m for _, m, _ in parts], np.uint8)
    return v.astype(np.float64), f.astype(np.int32), mats[fp], which(v), fp

# ---------- skeleton ----------
BONES = ['hips', 'spine', 'head', 'uarm.L', 'farm.L', 'uarm.R', 'farm.R',
         'thigh.L', 'shin.L', 'foot.L', 'thigh.R', 'shin.R', 'foot.R', 'tail', 'cape']
BI = {b: i for i, b in enumerate(BONES)}
PARENT = {'hips': None, 'spine': 'hips', 'head': 'spine', 'uarm.L': 'spine', 'farm.L': 'uarm.L',
          'uarm.R': 'spine', 'farm.R': 'uarm.R', 'thigh.L': 'hips', 'shin.L': 'thigh.L', 'foot.L': 'shin.L',
          'thigh.R': 'hips', 'shin.R': 'thigh.R', 'foot.R': 'shin.R', 'tail': 'head', 'cape': 'spine'}
PIVOT = {'hips': J['hips'], 'spine': J['spine'], 'head': J['neck'],
         'uarm.L': J['sh'], 'farm.L': J['el'], 'uarm.R': M(J['sh'], -1), 'farm.R': M(J['el'], -1),
         'thigh.L': J['hip'], 'shin.L': J['kn'], 'foot.L': J['an'],
         'thigh.R': M(J['hip'], -1), 'shin.R': M(J['kn'], -1), 'foot.R': M(J['an'], -1),
         'tail': hpt((0, .14, 1.0)), 'cape': (0, .07, .735)}
# weight capsules: bone -> (a, b, ra, rb, side)
WCAP = {'hips': ((0, 0, .48), (0, 0, .53), .08, .08, 0), 'spine': ((0, 0, .6), (0, 0, .73), .08, .06, 0),
        'head': ((0, 0, .825), (0, 0, .95), .085, .11, 0)}
for s, n in ((1, 'L'), (-1, 'R')):
    WCAP['uarm.'+n] = (M(J['sh'], s), M(J['el'], s), .035, .029, s)
    WCAP['farm.'+n] = (M(J['el'], s), M(J['hand'], s), .029, .028, s)
    WCAP['thigh.'+n] = (M(J['hip'], s), M(J['kn'], s), .052, .038, s)
    WCAP['shin.'+n] = (M(J['kn'], s), M(J['an'], s), .038, .027, s)
    WCAP['foot.'+n] = (M((.08, .012, .028), s), M(J['toe'], s), .03, .026, s)

def auto_weights(v, sigma=.016):
    P = (v[:, 0], v[:, 1], v[:, 2])
    W = np.zeros((len(v), len(BONES)))
    for b, (a, c, ra, rb, s) in WCAP.items():
        d = np.maximum(rcone(P, a, c, ra, rb), 0)
        w = np.exp(-(d/sigma)**2)+1e-12*np.exp(-d*20)
        if s: w = w/(1+np.exp(-(s*v[:, 0]+.001)/.0025))
        W[:, BI[b]] = w
    return W/W.sum(1, keepdims=True)

def one(v, b):
    W = np.zeros((len(v), len(BONES))); W[:, BI[b]] = 1; return W

def skirt_weights(v, top=.47, bot=.38, hipw=.5):
    A = auto_weights(v)
    S = np.zeros_like(A)
    l = 1/(1+np.exp(-v[:, 0]/.028))
    S[:, BI['hips']] = hipw; S[:, BI['thigh.L']] = (1-hipw)*l; S[:, BI['thigh.R']] = (1-hipw)*(1-l)
    t = np.clip((top-v[:, 2])/(top-bot), 0, 1); t = t*t*(3-2*t)
    P = (v[:, 0], v[:, 1], v[:, 2])
    da = np.minimum(smin(uarm(P, 1), farm(P, 1), .015), smin(uarm(P, -1), farm(P, -1), .015))
    t = (t*np.clip((da-.022)/.012, 0, 1))[:, None]
    return A*(1-t)+S*t

def weights_for(layer, parts, v, vpart):
    W = auto_weights(v)
    names = [p[0] for p in parts]
    for i, n in enumerate(names):
        m = vpart == i
        if not m.any(): continue
        if layer == 'hair':
            W[m] = one(v[m], 'head')
            if n.startswith('hair'):
                t = np.clip((v[m, 1]-.15)/.09, 0, 1)[:, None]
                W[m] = W[m]*(1-t)+one(v[m], 'tail')*t
        elif n in ('mantle', 'clasp', 'collar', 'cravat', 'lapel', 'buttons', 'strap'): W[m] = one(v[m], 'spine')
        elif n == 'cape':
            t = np.clip((.71-v[m, 2])/.1, 0, 1)[:, None]
            W[m] = one(v[m], 'spine')*(1-t)+one(v[m], 'cape')*t
        elif n in ('belt', 'buckle', 'pouch', 'pouchclasp') or (n == 'sash' and layer == 'outfit_coat'): W[m] = one(v[m], 'hips')
        elif n in ('tunic', 'trim') or (n == 'sash' and layer == 'outfit_ranger'): W[m] = skirt_weights(v[m], .555, .48, .55)
        elif n in ('coat', 'hem', 'sashend'): W[m] = skirt_weights(v[m], .56, .46, .4)
    return W

def rot(rx, ry, rz):
    rx, ry, rz = np.radians([rx, ry, rz])
    cx, sx, cy, sy, cz, sz = np.cos(rx), np.sin(rx), np.cos(ry), np.sin(ry), np.cos(rz), np.sin(rz)
    Rx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
    Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]])
    Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return Rz@Ry@Rx

def fk(pose):
    """pose: {bone:(rx,ry,rz)} -> list of 4x4 globals (rest space -> posed), ground-corrected"""
    G = {}
    for b in BONES:
        R = np.eye(4); R[:3, :3] = rot(*pose.get(b, (0, 0, 0)))
        p = np.array(PIVOT[b], float)
        T = np.eye(4); T[:3, 3] = p; Ti = np.eye(4); Ti[:3, 3] = -p
        L = T@R@Ti
        G[b] = L if PARENT[b] is None else G[PARENT[b]]@L
    # ground contact: lowest sole point to z=0
    lo = 1e9
    for s, n in ((1, 'L'), (-1, 'R')):
        for q in ((.08, .035, 0), (.092, -.108, 0)):
            lo = min(lo, (G['foot.'+n]@np.array([q[0]*s, q[1], q[2], 1]))[2])
    S = np.eye(4); S[2, 3] = -lo
    return np.stack([S@G[b] for b in BONES])

def skin(v, W, G):
    vh = np.concatenate([v, np.ones((len(v), 1))], 1)
    out = np.zeros((len(v), 3))
    for i in range(len(BONES)):
        w = W[:, i]
        if w.max() < 1e-6: continue
        out += w[:, None]*(vh@G[i].T)[:, :3]
    return out

# ---------- poses ----------
def idle():
    # relaxed contrapposto: weight on one leg, right hand on the hip
    return {'uarm.L': (5, 8, 0), 'farm.L': (-14, 4, 0), 'uarm.R': (14, 22, 0), 'farm.R': (-18, -78, 0), 'head': (2, -2, 3),
            'hips': (0, 3, 0), 'spine': (0, -5, 0), 'thigh.L': (-3, -3, 12), 'thigh.R': (2, 0, -4), 'shin.L': (4, 0, 0)}

def neutral():
    # plain standing: arms hanging a little off the body, feet under the hips, weight even
    return {'uarm.L': (3, 8, 0), 'farm.L': (-9, 0, 0), 'uarm.R': (3, -8, 0), 'farm.R': (-9, 0, 0),
            'thigh.L': (0, 0, 5), 'thigh.R': (0, 0, -5)}

def walk(ph):
    s = np.sin(2*np.pi*ph); c = np.cos(2*np.pi*ph)
    p = {}
    A = 23
    def legp(s, c):
        th = -A*s-3
        kn = 7+46*max(0, c)**1.5
        ex = (-12*s*s if s > 0 else 26*s*s)+10*max(0, c)**2
        return th, kn, -(th+kn)+ex
    for n, (ss, cc) in (('L', (s, c)), ('R', (-s, -c))):
        th, kn, ft = legp(ss, cc)
        p['thigh.'+n] = (th, 0, 0); p['shin.'+n] = (kn, 0, 0); p['foot.'+n] = (ft, 0, 0)
        ry = 8 if n == 'L' else -8
        p['uarm.'+n] = (19*ss+2, ry, 0)
        p['farm.'+n] = (-(16+12*max(0, -ss)), 0, 0)
    p['hips'] = (0, 1.5*s, -4*s)
    p['spine'] = (3.5, -1.5*s, 9*s)
    p['head'] = (-3, 0, -5*s)
    p['tail'] = (6+5*np.sin(4*np.pi*ph+.8), 0, 5*s)
    p['cape'] = (9+4*np.sin(4*np.pi*ph+1.2), 0, -3*s)
    return p

LAYERS = {'body': lambda: [('body', SKIN, body)],
          'hair_spiky': hair_spiky, 'hair_pony': hair_pony, 'hair_curls': hair_curls,
          'outfit_ranger': outfit_ranger, 'outfit_coat': outfit_coat}

def build(name):
    parts = LAYERS[name]()
    v, f, fm, vp, fp = mesh_layer(parts)
    kind = 'hair' if name.startswith('hair') else name
    W = weights_for(kind, parts, v, vp)
    wl = W[:, [BI[b] for b in BONES if b.endswith('.L')]].sum(1)[f].mean(1)
    wr = W[:, [BI[b] for b in BONES if b.endswith('.R')]].sum(1)[f].mean(1)
    side = np.where(wl > .5, 1, np.where(wr > .5, 2, 0))
    code = fm.astype(np.uint16) | (side.astype(np.uint16) << 4) | ((fp % 63).astype(np.uint16) << 6)
    return dict(v=v, f=f, fm=code, W=W)

# face anchors in rest space (head bone)
ANCH = {k: hpt(p) for k, p in {'eyeL': (.052, -.15, .84), 'eyeR': (-.052, -.15, .84), 'mouth': (0, -.15, .77),
        'eyeSide': (-.1, -.125, .84), 'mouthSide': (-.06, -.15, .772), 'nose': (0, -.17, .808)}.items()}
