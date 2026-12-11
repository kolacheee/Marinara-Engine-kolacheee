import numpy as np
from PIL import Image
import sheet, render
from sheet import CH, get, up, onbg, B, pal
D = ('front', 'side', 'back')
# 1 turnaround + 4-frame walk
rows = [np.concatenate([onbg(up(get(c, 'idle', d), 3)) for d in D]+[onbg(up(get(c, 'walk%d' % i, 'side'), 3)) for i in (2, 4, 6, 0)], 1) for c in CH]
Image.fromarray(np.concatenate(rows, 0)).save('out/turnaround-and-walk.png')
# 2 heads zoom
rows = [np.concatenate([onbg(up(get(c, 'idle', d)[28:68, 28:72], 8)) for c in CH], 1) for d in ('front', 'side')]
Image.fromarray(np.concatenate(rows, 0)).save('out/heads.png')
# 3 gifs
def gif(name, cells, k=4):
    fr = []
    for i in range(8):
        fr.append(Image.fromarray(np.concatenate([onbg(up(get(c, 'walk%d' % i, d), k)) for c, d in cells], 1)))
    fr[0].save(name, save_all=True, append_images=fr[1:], duration=110, loop=0)
gif('out/walk-side.gif', [(c, 'side') for c in CH])
gif('out/walk-front-back.gif', [('a', 'front'), ('a', 'back'), ('b', 'front'), ('b', 'back'), ('f', 'front'), ('f', 'back')])
# 4 layers: body, hairs, outfits alone, then mixes on one body
p = CH['a']['p']
def solo(layer, d='front'):
    return render.frame([B[('idle', layer, d)]], B[('idle', 'G')], d, p, (70, 140, 90))
row1 = np.concatenate([onbg(up(solo(l), 4)) for l in ('body', 'hair_spiky', 'hair_pony', 'hair_curls', 'outfit_ranger', 'outfit_coat')], 1)
skins = ['#f1c9a5', '#d79a6c', '#a8693f', '#7a4a2e', '#e8b48c', '#5e3a26']
hairs = ['#e0b64a', '#2c2a33', '#c0492c', '#cfc8d8', '#6b4a2f', '#3c5fa8']
c1 = ['#a8323c', '#5878b8', '#3f7d6a', '#7b3f8c', '#c79a3a', '#e3dccb']
c2 = ['#2f3440', '#6b5a48', '#4a4458', '#3b3f55', '#3d5a80', '#5a3b2e']
ac = ['#e9e2d0', '#e2c14a', '#c8553d', '#d9a93f', '#2f8f7f', '#8a4fa0']
eyes = [(60, 120, 200), (120, 80, 50), (70, 140, 90), (150, 90, 170), (70, 160, 150), (200, 150, 60)]
cells = []
i = 0
for o in ('outfit_ranger', 'outfit_coat'):
    r = []
    for h in ('hair_spiky', 'hair_pony', 'hair_curls')*2:
        k = (i*5+i//6) % 6
        pp = pal(skins[i % 6], hairs[(i*5+2) % 6], c1[(i+i//6) % 6], c2[(i*5) % 6], ac[(i+3) % 6])
        r.append(onbg(up(sheet.fr('idle', 'front', h, o, pp, eyes[i % 6]), 4))); i += 1
    cells.append(np.concatenate(r, 1))
Image.fromarray(np.concatenate([row1]+cells, 0)).save('out/layers-and-mixes.png')
