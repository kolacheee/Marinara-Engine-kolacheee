"""Bald mannequin body guides for drawing outfits over. 4 cells of 48x96 art px at x8 on 1536x1024."""
import pickle, numpy as np, json
import render, model
from render import ramp
from PIL import Image
L = pickle.load(open('layers.pkl', 'rb'))
WW, WH, K, YTOP, Y0 = 48, 96, 8, 28, 128
pal = {1: ramp('#dfa878', .95)}
b = L['body']
KID = (.80, .62)        # child: body narrower and much shorter below the neck, head kept full size (~3.3 heads tall)
def kidify(v, p):
    kx, kz = KID; v = v.copy()
    t = np.clip((v[:, 2]-(p[2]-.035))/.05, 0, 1)[:, None]; t = t*t*(3-2*t)
    body = v*np.array([kx, kx, kz]); head = (v-p)+p*np.array([kx, kx, kz])
    return body*(1-t)+head*t
# body types (r39): (height factor below the neck, width factor as a function of body height z 0..~.8, depth factor)
# heads stay full size (the head layers fit every body); only the body below the neck changes
def _w(*knots):
    zs, fs = zip(*knots); return lambda z: np.interp(z, zs, fs)
BODY = {   # height, width(z), depth, limb thickness
    'tall':     (1.07, _w((0, .97), (1, .97)), .97, .97),
    'short':    (.90, _w((0, 1.0), (1, 1.0)), 1.0, 1.0),
    'slim':     (1.0, _w((0, .88), (1, .88)), .88, .88),
    'heavy':    (1.0, _w((0, 1.1), (.3, 1.2), (.45, 1.42), (.55, 1.6), (.65, 1.5), (.75, 1.22), (1, 1.1)), 1.5, 1.3),
    'muscular': (1.0, _w((0, 1.06), (.45, 1.02), (.58, 1.12), (.7, 1.32), (.78, 1.25), (1, 1.1)), 1.15, 1.3),
    'curvy':    (1.0, _w((0, 1.0), (.42, 1.2), (.5, 1.24), (.58, .96), (.66, 1.1), (.72, 1.04), (1, 1.0)), 1.08, 1.06),
    'dwarf':    (.70, _w((0, 1.2), (.5, 1.4), (.75, 1.3), (1, 1.2)), 1.35, 1.35),
    'gnome':    (.56, _w((0, .9), (.5, .95), (1, .9)), .95, .9),
}
def shape(v, p, hz, wf, dy, lt, G):
    """scale the posed body below the neck: torso height hz about the feet and width wf(z) / depth dy about the centre
    line; arms and legs are carried rigidly by their shoulder / hip joint (they move out with a wider torso but are not
    stretched sideways), and only stretched in height"""
    Wt = b['W']; BI = model.BI
    def joint(bone, key, sgn):
        jp = np.array([model.J[key][0]*sgn, model.J[key][1], model.J[key][2], 1.]); return (G[BI[bone]]@jp)[:3]
    # tall / short (owner 12-15): height comes from the LEGS only; torso, neck and arms keep the standard length and ride
    # up or down on them. Squat races (dwarf, gnome) still scale the whole body below the neck.
    legs_only = hz != 1 and hz >= .85
    zh = max(joint('thigh.L', 'hip', 1)[2], joint('thigh.R', 'hip', -1)[2])
    def zmap(z): return z + (hz-1)*np.minimum(z, zh) if legs_only else z*hz
    def tor(q):
        w = wf(q[..., 2]/max(p[2], 1e-6))
        return np.stack([q[..., 0]*w, q[..., 1]*dy, zmap(q[..., 2])], -1)
    out = tor(v); acc = np.zeros(len(v))
    for bones, (bone, key, sgn) in ((('uarm.L', 'farm.L'), ('uarm.L', 'sh', 1)), (('uarm.R', 'farm.R'), ('uarm.R', 'sh', -1)),
                                    (('thigh.L', 'shin.L', 'foot.L'), ('thigh.L', 'hip', 1)), (('thigh.R', 'shin.R', 'foot.R'), ('thigh.R', 'hip', -1))):
        wgt = Wt[:, [BI[x] for x in bones]].sum(1)
        if not wgt.any(): continue
        A = joint(bone, key, sgn); A2 = tor(A)
        az = 1. if (legs_only and key == 'sh') else hz
        lim = A2 + (v-A)*(np.array([lt, 1, az]) if key == 'sh' else np.array([lt, min(1., hz), hz]))   # stride shrinks with leg length; side view must fit the cell
        out = out*(1-wgt[:, None]) + lim*wgt[:, None]
    t = np.clip((v[:, 2]-(p[2]-.035))/.05, 0, 1)[:, None]; t = t*t*(3-2*t)
    head = (v-p)+np.array([p[0], p[1], zmap(p[2])])
    return out*(1-t)+head*t, float(zmap(p[2]))
def cell(pose, d, kid=False, bt=None):
    G = model.fk(pose); cam = render.camera(d)
    V = model.skin(b['v'], b['W'], G); P3 = (G[model.BI['head']]@np.array([*model.PIVOT['head'], 1.]))[:3]
    if kid: V = kidify(V, P3); P3 = P3*np.array([KID[0], KID[0], KID[1]])
    if bt: hz, wf, dy, lt = BODY[bt]; V, pz = shape(V, P3, hz, wf, dy, lt, G); P3 = np.array([P3[0], P3[1], pz])
    code, pd, pn = render.downsample(*render.render_layer(V, b['f'], b['fm'], cam))
    tone, line = render.shade(code, pd, pn, d)
    pm = (code & 15).astype(np.uint8)
    img = render.colourise(pm, tone, line, render.outline(pm), pal)
    xs = np.nonzero(img[..., 3].any(0))[0]; ys = np.nonzero(img[..., 3].any(1))[0]
    assert xs.min() >= 24 and xs.max() < 72 and ys.min() >= YTOP and ys.max() < YTOP+WH, (xs.min(), xs.max(), ys.min(), ys.max())
    nx, ny, _ = render.project(P3, cam)
    win = img[YTOP:YTOP+WH, 24:72]
    return np.where(win[..., 3:] > 0, win[..., :3], np.array([255, 0, 255], np.uint8)), (int(round(nx)), int(round(ny)))
SHEETS = {'stand': [(model.neutral(), d) for d in ('front', 'side', 'back')],
          'idle': [(model.idle(), d) for d in ('front', 'side', 'back')],
          'walk-side': [(model.walk(i/8), 'side') for i in (2, 4, 6, 0)],
          'walk-front': [(model.walk(i/8), 'front') for i in (2, 4, 6, 0)],
          'walk-back': [(model.walk(i/8), 'back') for i in (2, 4, 6, 0)]}
if __name__ == '__main__':
    import sys
    kid = 'kid' in sys.argv
    bt = next((a for a in sys.argv[1:] if a in BODY), None)
    meta = json.load(open('out/body-guide-meta.json')) if (kid or bt) else {}
    only = [a for a in sys.argv[1:] if a != 'kid' and a not in BODY]
    if only: meta = json.load(open('out/body-guide-meta.json'))
    for name, cells in SHEETS.items():
        if only and name not in only: continue
        if kid: name = 'kid-'+name
        if bt: name = bt+'-'+name
        sheet = np.full((1024, 1536, 3), (255, 0, 255), np.uint8); meta[name] = []
        for i, (pose, d) in enumerate(cells):
            rgb, npx = cell(pose, d, kid, bt); meta[name].append(npx)
            sheet[Y0:Y0+WH*K, i*WW*K:(i+1)*WW*K] = np.kron(rgb, np.ones((K, K, 1), np.uint8))
        Image.fromarray(sheet).save(f'out/body-guide-{name}.png')
    json.dump(meta, open('out/body-guide-meta.json', 'w')); print(meta)
