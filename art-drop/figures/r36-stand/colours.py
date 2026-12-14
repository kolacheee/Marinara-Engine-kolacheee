"""Colour variants on ONE head and ONE outfit: skin row, hair rows, eye row. Only the named thing changes per row."""
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFont
import round5
from sheet import pal
r34 = round5.r34
SKIN = [('porcelain', '#f6d5b8'), ('fair', '#efc49e'), ('peach', '#e3ad82'), ('tan', '#d09a6a'), ('olive', '#b98556'), ('brown', '#9a5f3a'), ('deep brown', '#7a4a2e'), ('ebony', '#5a3524')]
HAIR = [('black', '#26232b'), ('blue-black', '#2a2f45'), ('dark brown', '#43301f'), ('brown', '#6b4a2f'), ('chestnut', '#84502e'), ('light brown', '#9a7044'), ('auburn', '#8a3a26'), ('red', '#b8432a'),
        ('ginger', '#d0703a'), ('strawberry', '#d99a66'), ('dark blonde', '#b08a4a'), ('golden', '#d9b04f'), ('pale blonde', '#ead9a0'), ('ash', '#9a948c'), ('grey', '#8e8e96'), ('white', '#e6e2dc')]
EYE = [('dark brown', (110, 62, 36)), ('brown', (168, 98, 48)), ('amber', (236, 164, 44)), ('green', (64, 196, 96)), ('teal', (48, 204, 190)), ('blue', (64, 140, 250)), ('grey', (170, 184, 204)), ('violet', (156, 104, 232))]
FHAIR = [('rose', '#e87aa8'), ('magenta', '#c8328c'), ('crimson', '#b01838'), ('violet', '#7a48c8'), ('lilac', '#b8a0e8'), ('indigo', '#3a3a9a'), ('azure', '#3a8ae0'), ('ice blue', '#a8d8f0'),
         ('teal', '#2a9a94'), ('emerald', '#2a9a50'), ('lime', '#9ac83a'), ('mint', '#a0e8c0'), ('sunset', '#f08a3a'), ('gold', '#f0c830'), ('silver', '#c8ccd8'), ('ink', '#16161e')]
FEYE = [('red', (224, 48, 48)), ('pink', (240, 110, 180)), ('gold', (250, 208, 48)), ('lime', (160, 232, 56)), ('cyan', (56, 224, 240)), ('magenta', (216, 56, 216)), ('silver', (214, 222, 236)), ('orange', (248, 130, 36))]
FSKIN = [('orc green', '#7fa65a'), ('moss', '#4f7a4a'), ('sky blue', '#7aa8d8'), ('deep blue', '#3f5a9a'), ('lavender', '#b49ad8'), ('ember red', '#c8503c'), ('ash grey', '#9a9aa4'), ('bone white', '#e8e6de')]
BASE = dict(skin='#e3ad82', hair='#6b4a2f', eye=(60, 150, 90))
def cell(head, o, crop, k, **kw):
    b = {**BASE, **kw}
    r34.CH['zz'] = dict(head=head, o=o, p=pal(b['skin'], b['hair'], '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=b['eye'])
    f = round5.rgb(r34.get('zz', 'stand', 0)); x, y, w, h = crop
    return np.kron(f[y:y+h, x:x+w], np.ones((k, k, 1), np.uint8))
def row(title, cells, names):
    im = np.concatenate(cells, 1); H, W = im.shape[:2]
    out = Image.new('RGB', (W, H+64), (58, 66, 84)); out.paste(Image.fromarray(im), (0, 40)); d = ImageDraw.Draw(out)
    f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20); f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
    d.text((10, 8), title, font=f, fill=(240, 236, 226)); cw = W//len(cells)
    for i, n in enumerate(names): d.text((i*cw+10, H+40), n, font=f2, fill=(210, 206, 196))
    return np.asarray(out)
def sheet(head='t5', o='o3', dst='/mnt/project-files/figures/review/r36/colour-variants.png'):
    C = (44, 66, 104, 84)
    rows = [row('SKIN (same hair, eyes, outfit)', [cell(head, o, C, 3, skin=c) for _, c in SKIN], [n for n, _ in SKIN]),
            row('HAIR (same skin, eyes, outfit)', [cell(head, o, C, 3, hair=c) for _, c in HAIR[:8]], [n for n, _ in HAIR[:8]]),
            row('', [cell(head, o, C, 3, hair=c) for _, c in HAIR[8:]], [n for n, _ in HAIR[8:]]),
            row('EYES (same skin, hair, outfit; closer crop)', [cell(head, o, (70, 94, 52, 30), 6, eye=c) for _, c in EYE], [n for n, _ in EYE]),
            row('UNNATURAL SKIN (same hair, eyes, outfit)', [cell(head, o, C, 3, skin=c) for _, c in FSKIN], [n for n, _ in FSKIN]),
            row('UNNATURAL HAIR (fantasy, modern, sci-fi)', [cell(head, o, C, 3, hair=c) for _, c in FHAIR[:8]], [n for n, _ in FHAIR[:8]]),
            row('', [cell(head, o, C, 3, hair=c) for _, c in FHAIR[8:]], [n for n, _ in FHAIR[8:]]),
            row('UNNATURAL EYES (closer crop)', [cell(head, o, (70, 94, 52, 30), 6, eye=c) for _, c in FEYE], [n for n, _ in FEYE]),
            row('Deep skin with light hair, fair skin with black hair', [cell(head, o, C, 3, skin=s, hair=h, eye=e) for s, h, e in
                 (('#5a3524', '#e6e2dc', (130, 85, 50)), ('#7a4a2e', '#26232b', (84, 52, 34)), ('#9a5f3a', '#d9b04f', (200, 140, 50)), ('#b98556', '#8a3a26', (60, 150, 90)),
                  ('#f6d5b8', '#26232b', (70, 130, 210)), ('#efc49e', '#d0703a', (70, 170, 150)), ('#d09a6a', '#8e8e96', (120, 130, 145)), ('#e3ad82', '#ead9a0', (140, 120, 60)))], ['']*8)]
    Image.fromarray(np.concatenate(rows, 0)).save(dst)
if __name__ == '__main__': sheet(*sys.argv[1:])
