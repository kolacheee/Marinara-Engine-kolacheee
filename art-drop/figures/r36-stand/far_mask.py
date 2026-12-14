"""Far-limb masks per guide cell (from the 3D pose): which drawn pixels belong to the arm/leg farther from the camera."""
import numpy as np, pickle
import render, model, guide_body as gb
out = {}
for kid in (False, True):
  for name, cells in gb.SHEETS.items():
    if kid: name = 'kid-'+name
    for i, (pose, d) in enumerate(cells):
        G = model.fk(pose); cam = render.camera(d); b = gb.b
        V = model.skin(b['v'], b['W'], G)
        if kid: V = gb.kidify(V, (G[model.BI['head']]@np.array([*model.PIVOT['head'], 1.]))[:3])
        code, pd, pn = render.downsample(*render.render_layer(V, b['f'], b['fm'], cam))
        side = ((code >> 4) & 3)[gb.YTOP:gb.YTOP+gb.WH, 24:72]; dep = pd[gb.YTOP:gb.YTOP+gb.WH, 24:72]
        hip = 68 if kid else 52
        far = np.zeros(side.shape, np.uint8); info = []
        yy = np.arange(gb.WH)[:, None]*np.ones((1, 48), int)
        for part, reg in ((1, yy < hip+4), (2, yy >= hip+4)):     # 1 arms, 2 legs
            m1, m2 = (side == 1) & reg, (side == 2) & reg
            if m1.sum() < 4 or m2.sum() < 4: info.append(None); continue
            d1, d2 = np.median(dep[m1]), np.median(dep[m2]); info.append(round(float(d1-d2), 3))
            if abs(d1-d2) > .025: far[(m1 if d1 > d2 else m2)] = part
        out[f'{name}/{i}'] = far; print(name, i, d, 'hip row', hip, 'depth diff arms/legs', info, 'far px', int((far == 1).sum()), int((far == 2).sum()))
np.savez('out/body-guide-far.npz', **out)
