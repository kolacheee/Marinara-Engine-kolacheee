"""Headless mannequin per guide cell (from the 3D pose): the true neck shape, shading and outline, to stand behind the
drawn collar instead of a synthetic pillar."""
import numpy as np
import render, model, guide_body as gb
b = gb.b; hi = model.BI['head']
keepf = (b['W'][b['f']][:, :, hi].max(1) < .5)
f2, fm2 = b['f'][keepf], b['fm'][keepf]
out = {}
for kid in (False, True):
  for name, cells in gb.SHEETS.items():
    if kid: name = 'kid-'+name
    for i, (pose, d) in enumerate(cells):
        G = model.fk(pose); cam = render.camera(d)
        V = model.skin(b['v'], b['W'], G)
        if kid: V = gb.kidify(V, (G[hi]@np.array([*model.PIVOT['head'], 1.]))[:3])
        code, pd, pn = render.downsample(*render.render_layer(V, f2, fm2, cam))
        tone, line = render.shade(code, pd, pn, d)
        pm = (code & 15).astype(np.uint8); ol = render.outline(pm)
        mat = np.where(pm > 0, 1, 0).astype(np.uint8); mat[ol > 0] = 9
        tone = np.asarray(tone)+1; tone[np.asarray(line) > 0] = 1
        sl = (slice(gb.YTOP, gb.YTOP+gb.WH), slice(24, 72))
        out[f'{name}/{i}/mat'] = mat[sl]; out[f'{name}/{i}/tone'] = tone[sl].astype(np.uint8)
        print(name, i, d, int((mat[sl] > 0).sum()), 'tones', np.unique(tone[sl][mat[sl] == 1]))
np.savez('out/body-guide-neck.npz', **out)
