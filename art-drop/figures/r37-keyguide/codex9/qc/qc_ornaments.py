"""QC for r39 tusk/horn sheets (ta tb ra-re). Run with ~/art-tools/venv/bin/python -I qc/qc_ornaments.py from r39-round9.
Writes enlarged keyed crops into qc/ and prints metrics."""
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, '/home/kolache/Downloads/figure-samples/r34-outfits/repo/art-drop/figures/r36-stand')
import lattice
R = '/home/kolache/Downloads/figure-samples/r39-round9/'

def is_bg(a): return (a[..., 0] > 170) & (a[..., 1] < 110) & (a[..., 2] > 170)
def is_key(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return (b < .42*g) & (g > .68*r) & (g < 1.1*r) & (r > 80)
def wide(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    return is_key(a) | ((b < .2*g) & (g > .5*r) & (g < 1.1*r) & (r > 60))

def classify(rgb):
    r, g, b = rgb[:, 0], rgb[:, 1], rgb[:, 2]
    mx = rgb.max(1); mn = rgb.min(1); sat = (mx-mn)/np.maximum(mx, 1); lum = rgb.mean(1)
    cls = np.full(len(rgb), 2)
    dark = lum < 52; white = (lum > 232) & (sat < .08)
    green = (g > r*1.25) & (g > b*1.15) & (sat > .3)
    blue = (b > r*1.3) & (b > g*1.1) & (sat > .3)
    warm = (r > b*1.18) & (r >= g) & (sat > .16)
    lip = warm & (g < r*.62) & (lum < 150)
    cls[warm] = 1; cls[lip] = 12; cls[green] = 11; cls[blue] = 5; cls[white] = 10; cls[dark] = 9
    tone = np.zeros(len(rgb), int); tone[cls == 5] = np.digitize(lum[cls == 5], (70, 120))+1
    return cls, tone

PAL = np.array([[0x18, 0x30, 0x80], [0x28, 0x48, 0xc0], [0x60, 0x88, 0xf0], [0xa8, 0xc0, 0xff], [0x24, 0x16, 0x1f]])
MARKS = {'front': [(248, 277, 532, 541), (298, 327, 532, 541), (248, 277, 552, 581), (298, 327, 552, 581), (268, 307, 602, 611)],
         'side': [(798, 827, 532, 541), (798, 827, 552, 581), (828, 847, 602, 611)], 'back': []}
WIN = {'front': 48, 'side': 528, 'back': 1008}
GUIDE = np.array(Image.open(R+'head-guide-key4.png').convert('RGB')).astype(int)
HEAD_G = ~is_bg(GUIDE)

def pipeline(img, key):
    out = {}
    nb = lambda a: is_bg(a) | key(a)
    for i, v in enumerate(('front', 'side', 'back')):
        med, filled, _ = lattice.sample(img, nb, 48+i*480, 192, 480, 800, 5, (48+i*480+242, 634), (160, 96), (48, 88))
        cls, tone = classify(med.reshape(-1, 3)); cls = cls.reshape(160, 96); cls[~filled] = 0
        lab, n = ndi.label(cls > 0, structure=np.ones((3, 3)))
        sz = ndi.sum(cls > 0, lab, range(1, n+1)) if n else []
        out[v] = dict(med=med, cls=cls.copy(), lab=lab, n=n, sizes=sorted([int(s) for s in sz], reverse=True))
    return out

def run(name):
    img = np.array(Image.open(R+f'out/{name}.png').convert('RGB')).astype(int)
    H, W, _ = img.shape
    lay = ~is_bg(img) & ~is_key(img)
    layw = ~is_bg(img) & ~wide(img)
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    mx = img.max(2); mn = img.min(2); sat = (mx-mn)/np.maximum(mx, 1); lum = img.mean(2)
    blue = (b > r*1.3) & (b > g*1.1) & (sat > .3)
    d = np.sqrt(((img[..., None, :]-PAL[None, None])**2).sum(3)); near = d.argmin(2); dmin = d.min(2)
    outl = (dmin < 40) & (near == 4)
    orn = layw & (blue | outl)
    # ornament = blue pixels + dark outline pixels connected to blue
    blab, bn = ndi.label(ndi.binary_closing(blue & layw, np.ones((3, 3))) | (blue & layw), np.ones((3, 3)))
    rep = {'name': name}
    for v, (x0, x1) in {'front': (48, 528), 'side': (528, 1008), 'back': (1008, 1488)}.items():
        sl = np.zeros((H, W), bool); sl[:, max(0, x0-48):min(W, x1+48)] = True
        bv = blue & layw & sl
        # include the outline next to blue
        ov = (bv | (layw & ndi.binary_dilation(bv, np.ones((9, 9))) & (lum < 80))) & sl
        ys, xs = np.nonzero(ov)
        info = {}
        if len(xs) == 0:
            rep[v] = 'empty'; continue
        info['bbox'] = (int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max()))
        info['cross_window'] = int(((xs < x0) | (xs >= x1) | (ys < 192) | (ys >= 992)).sum())
        info['below960'] = int((ys >= 960).sum())
        lab, n = ndi.label(ov, np.ones((3, 3)))
        sz = ndi.sum(ov, lab, range(1, n+1))
        comps = []
        for k in np.argsort(-sz):
            if sz[k] < 30: continue
            yy, xx = np.nonzero(lab == k+1)
            m = lab == k+1
            # contact with head: dilate by 3 px, intersect head pixels of the drawn sheet (non-bg, non-ornament)
            head = (~is_bg(img)) & ~ov
            touch = int((ndi.binary_dilation(m, np.ones((5, 5))) & head).sum())
            touchg = int((ndi.binary_dilation(m, np.ones((5, 5))) & HEAD_G).sum())
            # gap: magenta pixels between component and guide head along 1-block band
            comps.append(dict(px=int(sz[k]), bbox=(int(xx.min()), int(xx.max()), int(yy.min()), int(yy.max())), touch_head=touch, touch_guide_head=touchg))
        info['components'] = comps
        info['small_comps'] = int((sz < 30).sum())
        # marks covered
        cov = []
        for (a, bb, c, dd) in MARKS[v]:
            k = int(ov[c:dd+1, a:bb+1].sum())
            if k: cov.append(((a, bb, c, dd), k))
        info['marks_covered'] = cov
        # palette
        pv = ov
        info['offpal_px'] = int((pv & (dmin > 45)).sum()); info['orn_px'] = int(pv.sum())
        hue = np.degrees(np.arctan2(np.sqrt(3)*(g-b), 2*r-g-b)) % 360
        bb_ = bv
        info['hue_pct'] = [float(np.percentile(hue[bb_], p)) for p in (1, 50, 99)] if bb_.any() else None
        info['purple_px'] = int((bb_ & (hue > 250) & (hue < 300) & (r > g)).sum())
        info['cyan_px'] = int((bb_ & (g > .85*b)).sum())
        info['pal_counts'] = [int((pv & (near == i) & (dmin < 45)).sum()) for i in range(5)]
        # grid: colour edges inside ornament, x residues
        e_x = (np.abs(np.diff(img, axis=1)).sum(2) > 60) & pv[:, 1:] & pv[:, :-1]
        e_y = (np.abs(np.diff(img, axis=0)).sum(2) > 60) & pv[1:] & pv[:-1]
        cx = np.bincount((np.nonzero(e_x)[1]+1) % 10, minlength=10); cy = np.bincount((np.nonzero(e_y)[0]+1) % 10, minlength=10)
        info['edge_x_mod10'] = cx.tolist(); info['edge_y_mod10'] = cy.tolist()
        # leftover yellow/olive inside ornament (raw pixels that wide-key would remove, enclosed by ornament)
        # holes = enclosed pixels that are really backdrop or key colour (pale highlights are NOT holes)
        orn_all = ndi.binary_fill_holes(ov) & ~(is_bg(img) | wide(img)) | ov
        filled = ndi.binary_fill_holes(orn_all)
        hole = filled & ~orn_all
        info['holes_px'] = int(hole.sum())
        hl, hn = ndi.label(hole)
        info['holes'] = [(int(ndi.find_objects(hl)[i][1].start), int(ndi.find_objects(hl)[i][0].start), int((hl == i+1).sum())) for i in range(hn) if (hl == i+1).sum() >= 4]
        info['hole_colours'] = [tuple(int(c) for c in img[hole][k]) for k in range(0, int(hole.sum()), max(1, int(hole.sum())//4))][:4]
        if v == 'front':
            # block symmetry: blocks at origin x=8+10i, y=2+10j; majority
            bl = {}
            for y0 in range(192+0, 992, 10):
                for xb in range(48, 528, 10):
                    bl[(xb, y0)] = ov[y0:y0+10, xb:xb+10].mean() > .5
            mism = []
            for (xb, y0), val in bl.items():
                mx_ = 566-xb
                if (mx_, y0) in bl and xb < 288 and bl[(mx_, y0)] != val: mism.append((xb, y0, val))
            info['sym_mismatch'] = len(mism); info['sym_list'] = mism
        rep[v] = info
    # pipeline
    for kname, key in (('is_key', is_key), ('wide', wide)):
        p = pipeline(img, key)
        rep['pipe_'+kname] = {v: dict(n=p[v]['n'], sizes=p[v]['sizes'][:8],
                                       cls=dict(zip(*[x.tolist() for x in np.unique(p[v]['cls'], return_counts=True)])))
                              for v in p}
        rep['_p_'+kname] = p
    return rep, img, lay, layw

def render(name, rep, img, lay, layw):
    # keyed crops at 4x, checkerboard for removed, block grid lines; both keys side by side
    for v, (cx) in (('front', 288), ('side', 768), ('back', 1248)):
        info = rep[v]
        if info == 'empty': continue
        x0, x1, y0, y1 = info['bbox']
        x0 = max(0, min(x0, cx-140)-20); x1 = min(1535, max(x1, cx+140)+20); y0 = max(0, min(y0, 430)-20); y1 = min(1023, max(y1, 640)+20)
        tiles = []
        for m in (lay, layw):
            c = img[y0:y1, x0:x1].copy()
            yy, xx = np.mgrid[y0:y1, x0:x1]
            chk = np.where(((xx//5 + yy//5) % 2)[..., None] == 0, 200, 235)
            mm = m[y0:y1, x0:x1]
            c = np.where(mm[..., None], c, chk)
            im = Image.fromarray(c.astype(np.uint8)).resize(((x1-x0)*4, (y1-y0)*4), Image.NEAREST)
            dr = ImageDraw.Draw(im)
            for gx in range(x0, x1):
                if gx % 10 == 8: dr.line(((gx-x0)*4, 0, (gx-x0)*4, im.height), fill=(150, 150, 150))
            for gy in range(y0, y1):
                if gy % 10 == 2: dr.line((0, (gy-y0)*4, im.width, (gy-y0)*4), fill=(150, 150, 150))
            for (a, b, cc, dd) in MARKS[v]:
                dr.rectangle(((a-x0)*4, (cc-y0)*4, (b-x0+1)*4, (dd-y0+1)*4), outline=(0, 200, 255), width=2)
            if v == 'front': dr.line(((288-x0)*4, 0, (288-x0)*4, im.height), fill=(0, 200, 0), width=2)
            # guide head outline in red dots
            ge = HEAD_G[y0:y1, x0:x1] & ~ndi.binary_erosion(HEAD_G[y0:y1, x0:x1])
            for gy, gx in zip(*np.nonzero(ge)):
                if (gx+gy) % 3 == 0: dr.point(((gx)*4+2, (gy)*4+2), fill=(255, 0, 0))
            dr.text((6, 6), f'{name} {v} {"is_key" if m is lay else "wide key"}  x{x0}-{x1} y{y0}-{y1}', fill=(0, 0, 0))
            tiles.append(im)
        out = Image.new('RGB', (tiles[0].width*2+16, tiles[0].height), 'white')
        out.paste(tiles[0], (0, 0)); out.paste(tiles[1], (tiles[0].width+16, 0))
        out.save(R+f'qc/{name}-keyed-{v}-4x.png')
    # pipeline cells with wide key, before the largest-component step: colour cells by class; largest component outlined
    cols = []
    for kname in ('is_key', 'wide'):
        p = rep['_p_'+kname]; tiles = []
        for v in ('front', 'side', 'back'):
            med = p[v]['med']; cls = p[v]['cls']; lab = p[v]['lab']
            c = np.where((cls > 0)[..., None], med, 255).astype(np.uint8)
            if p[v]['n']:
                sz = ndi.sum(cls > 0, lab, range(1, p[v]['n']+1)); keep = lab == 1+int(np.argmax(sz))
                drop = (cls > 0) & ~keep
                c[drop] = (255, 0, 0)
            im = Image.fromarray(c[0:140]).resize((96*6, 140*6), Image.NEAREST)
            ImageDraw.Draw(im).text((4, 4), f'{name} {v} {kname} (red = dropped by largest-component)', fill=(0, 0, 0))
            tiles.append(im)
        row = Image.new("RGB", (96*6*3+20, 840), 'white')
        for i, t in enumerate(tiles): row.paste(t, (i*(96*6+10), 0))
        cols.append(row)
    out = Image.new('RGB', (cols[0].width, 1690), 'white'); out.paste(cols[0], (0, 0)); out.paste(cols[1], (0, 850))
    out.save(R+f'qc/{name}-pipeline-cells-6x.png')

if __name__ == '__main__':
    allr = {}
    for n in sys.argv[1:] or ['ta', 'tb', 'ra', 'rb', 'rc', 'rd', 're']:
        rep, img, lay, layw = run(n)
        render(n, rep, img, lay, layw)
        for k in ('_p_is_key', '_p_wide'): rep.pop(k)
        allr[n] = rep
        print(json.dumps(rep, default=str))
    json.dump(allr, open(R+'qc/tusks-horns-metrics.json', 'w'), default=str, indent=1)
