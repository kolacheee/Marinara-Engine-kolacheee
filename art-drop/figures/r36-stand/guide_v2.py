"""Bald head-and-shoulders guides (front, side, back) for drawing heads over. 48x64 art px windows, x10."""
import pickle, numpy as np
import render, model
from render import ramp
from PIL import Image
L = pickle.load(open('layers.pkl', 'rb'))
WW, WH, AX, AY, K = 48, 64, 24, 44, 10
G = model.fk({})
b = L['body']; v = model.skin(b['v'], b['W'], G)
pal = {1: ramp('#dfa878', .95)}
cells = []; anchors = {}
for d in ('front', 'side', 'back'):
    cam = render.camera(d)
    buf = render.render_layer(v, b['f'], b['fm'], cam)
    code, pd, pn = render.downsample(*buf)
    tone, line = render.shade(code, pd, pn, d)
    pm = (code & 15).astype(np.uint8)
    img = render.colourise(pm, tone, line, render.outline(pm), pal)
    nx, ny, _ = render.project((G[model.BI['head']]@np.array([*model.PIVOT['head'], 1.]))[:3], cam)
    nx, ny = int(round(nx)), int(round(ny)); anchors[d] = (nx, ny)
    win = img[ny-AY:ny-AY+WH, nx-AX:nx-AX+WW]
    rgb = np.where(win[..., 3:] > 0, win[..., :3], np.array([255, 0, 255], np.uint8))
    cells.append(np.kron(rgb, np.ones((K, K, 1), np.uint8)))
sheet = np.full((1024, 1536, 3), (255, 0, 255), np.uint8)
row = np.concatenate(cells, 1); y0 = (1024-row.shape[0])//2; x0 = (1536-row.shape[1])//2
sheet[y0:y0+row.shape[0], x0:x0+row.shape[1]] = row
Image.fromarray(sheet).save('out/head-guide-v2.png')
print('offset', x0, y0, 'cell', WW*K, WH*K, anchors)
