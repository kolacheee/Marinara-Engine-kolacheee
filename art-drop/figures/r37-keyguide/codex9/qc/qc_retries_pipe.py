"""Simulates the CURRENT integrator on the retry sheets: split.ornament (load_head_key parts=True, is_key, blue pieces
of >=3 cells + touching dark, tusks rolled 2 cells down) and split.hair for the beard (load_head_key largest piece,
keep hair/accessory + touching dark). Also runs both with the wide key. Writes qc/<tag>-current-pipeline-6x.png
(colour = kept cell, red = removed cell, cyan frame = marks, rows: is_key / wide key) and prints cell counts."""
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, '/home/kolache/Downloads/figure-samples/r39-round9/qc')
import qc_ornaments as Q
R = Q.R
SHEETS = {'ta3': 'ta', 'ta2': 'rejected/ta-attempt2', 'ta1': 'rejected/ta-attempt1', 'tb2': 'tb', 'tb1': 'rejected/tb-attempt1',
          'rd2': 'rd', 'rd1': 'rejected/rd-attempt1', 'bg3': 'bg', 'bg2': 'rejected/bg-attempt2', 'bg1': 'rejected/bg-attempt1'}
# marks in cells: col = (x - x0 - 242)//5 + 48 ... computed from pixels
def cellrect(v, a, b, c, d):
    x0 = Q.WIN[v]
    return ((a-x0-240)//5+48, (b-x0-240)//5+48, (c-632)//5+88, (d-632)//5+88)

def load(img, key, parts):
    out = Q.pipeline(img, key)
    res = {}
    for v, p in out.items():
        cls = p['cls'].copy(); lab, n = p['lab'], p['n']
        if n > 1:
            sz = ndi.sum(cls > 0, lab, range(1, n+1))
            if parts: cls[np.isin(lab, [j+1 for j in range(n) if sz[j] < 6])] = 0
            else: cls[lab != 1+int(np.argmax(sz))] = 0
        res[v] = (cls, p['med'], p['cls'])
    return res

def ornament(img, key, tusk):
    h = load(img, key, True); out = {}
    for v, (cls, med, raw) in h.items():
        om = cls == 5
        near = ndi.binary_dilation(om, np.ones((3, 3)), iterations=2)
        lab, k = ndi.label(om | ((cls == 9) & near), structure=np.ones((3, 3)))
        keep = np.zeros(cls.shape, bool)
        for j in range(1, k+1):
            c = lab == j
            if (om & c).sum() >= 3: keep |= c
        c2 = np.where(keep, cls, 0); m2 = med.copy()
        if tusk: c2 = np.roll(c2, 2, 0); m2 = np.roll(m2, 2, 0); raw = np.roll(raw, 2, 0)
        out[v] = (c2, m2, raw)
    return out

def hair(img, key):
    h = load(img, key, False); out = {}
    for v, (cls, med, raw) in h.items():
        hm = np.isin(cls, (2, 5)); near = ndi.binary_dilation(hm, np.ones((3, 3)), iterations=2)
        lab, k = ndi.label((cls == 9) & near | hm, structure=np.ones((3, 3)))
        keep = np.zeros(cls.shape, bool)
        for j in range(1, k+1):
            c = lab == j
            if (hm & c).any(): keep |= c
        out[v] = (np.where(keep, cls, 0), med, raw)
    return out

CLSCOL = {1: (240, 180, 120), 2: None, 5: None, 9: None, 10: (255, 255, 255), 11: (0, 200, 0), 12: (230, 60, 60)}
def render(tag, res, y0=60, y1=140):
    rows = []
    for kname, r in res:
        tiles = []
        for v in ('front', 'side', 'back'):
            c2, med, raw = r[v]
            im = np.full((160, 96, 3), 255, np.uint8)
            im[c2 > 0] = med[c2 > 0]
            im[(raw > 0) & (c2 == 0)] = (255, 0, 0)
            # unusual classes inside the kept layer get a marker colour later
            big = Image.fromarray(im[y0:y1]).resize((96*6, (y1-y0)*6), Image.NEAREST); d = ImageDraw.Draw(big)
            for (a, b, c, dd) in Q.MARKS[v]:
                ca, cb, cc, cd = cellrect(v, a, b, c, dd)
                d.rectangle((ca*6, (cc-y0)*6, (cb+1)*6, (cd+1-y0)*6), outline=(0, 200, 255), width=1)
            for k in range(0, 96, 2): d.line((k*6, 0, k*6, big.height), fill=(225, 225, 225)) if False else None
            if v == 'front': d.line((48*6, 0, 48*6, big.height), fill=(0, 200, 0))
            d.text((4, 4), f'{tag} {v} {kname}  rows {y0}-{y1} = y{632+(y0-88)*5}-{632+(y1-88)*5}', fill=(0, 0, 0))
            tiles.append(big)
        row = Image.new('RGB', (96*6*3+20, tiles[0].height), (120, 120, 120))
        for i, t in enumerate(tiles): row.paste(t, (i*(96*6+10), 0))
        rows.append(row)
    out = Image.new('RGB', (rows[0].width, sum(r.height+10 for r in rows)), (120, 120, 120)); y = 0
    for r in rows: out.paste(r, (0, y)); y += r.height+10
    out.save(R+f'qc/{tag}-current-pipeline-6x.png')

if __name__ == '__main__':
    for tag in sys.argv[1:] or SHEETS:
        img = np.array(Image.open(R+'out/'+SHEETS[tag]+'.png').convert('RGB')).astype(int)
        res = []
        for kname, key in (('is_key', Q.is_key), ('wide', Q.wide)):
            r = hair(img, key) if tag.startswith('bg') else ornament(img, key, tag.startswith('t'))
            res.append((kname, r))
            s = []
            for v in ('front', 'side', 'back'):
                c2 = r[v][0]; u = dict(zip(*[x.tolist() for x in np.unique(c2[c2 > 0], return_counts=True)])) if (c2 > 0).any() else {}
                lab, n = ndi.label(c2 > 0, np.ones((3, 3)))
                ys, xs = np.nonzero(c2 > 0)
                bb = (int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())) if len(xs) else None
                s.append(f'{v}: pieces={n} cls={u} cellbbox={bb}')
            print(tag, kname, ' | '.join(s))
        if tag.startswith('bg'): render(tag, res, 70, 135)
        elif tag.startswith('rd'): render(tag, res, 10, 100)
        else: render(tag, res, 75, 105)
