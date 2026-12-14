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
def cell(pose, d, kid=False):
    G = model.fk(pose); cam = render.camera(d)
    V = model.skin(b['v'], b['W'], G); P3 = (G[model.BI['head']]@np.array([*model.PIVOT['head'], 1.]))[:3]
    if kid: V = kidify(V, P3); P3 = P3*np.array([KID[0], KID[0], KID[1]])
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
    meta = json.load(open('out/body-guide-meta.json')) if kid else {}
    only = [a for a in sys.argv[1:] if a != 'kid']
    if only: meta = json.load(open('out/body-guide-meta.json'))
    for name, cells in SHEETS.items():
        if only and name not in only: continue
        if kid: name = 'kid-'+name
        sheet = np.full((1024, 1536, 3), (255, 0, 255), np.uint8); meta[name] = []
        for i, (pose, d) in enumerate(cells):
            rgb, npx = cell(pose, d, kid); meta[name].append(npx)
            sheet[Y0:Y0+WH*K, i*WW*K:(i+1)*WW*K] = np.kron(rgb, np.ones((K, K, 1), np.uint8))
        Image.fromarray(sheet).save(f'out/body-guide-{name}.png')
    json.dump(meta, open('out/body-guide-meta.json', 'w')); print(meta)
