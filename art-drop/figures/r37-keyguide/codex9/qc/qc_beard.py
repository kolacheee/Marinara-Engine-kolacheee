"""QC for the bg (dwarf beard) attempts. Run from r39-round9: ~/art-tools/venv/bin/python -I qc/qc_beard.py
Writes qc/<tag>-keyed-{front,side,back}-3x.png (left is_key, right wide key; checker = removed, grey grid = 10 px
blocks, cyan = marks, green = x288, orange lines = y582/y612/y642/y840) and prints measurements."""
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, '/home/kolache/Downloads/figure-samples/r39-round9/qc')
import qc_ornaments as Q
R = Q.R
SHEETS = {'bg3': 'bg', 'bg2': 'rejected/bg-attempt2', 'bg1': 'rejected/bg-attempt1'}
GREY = np.array([[0x3a, 0x3a, 0x40], [0x6e, 0x6e, 0x78], [0xa4, 0xa4, 0xae], [0xd8, 0xd8, 0xe0], [0x24, 0x16, 0x1f],
                 [0x18, 0x30, 0x80], [0x28, 0x48, 0xc0], [0x60, 0x88, 0xf0], [0xa8, 0xc0, 0xff]])
WINX = {'front': (48, 528, 288), 'side': (528, 1008, 768), 'back': (1008, 1488, 1248)}

def measure(tag):
    img = np.array(Image.open(R+'out/'+SHEETS[tag]+'.png').convert('RGB')).astype(int)
    out = {}
    for kname, key in (('is_key', Q.is_key), ('wide', Q.wide)):
        lay = ~Q.is_bg(img) & ~key(img)
        lay = lay & ~ndi.binary_opening(np.zeros_like(lay), np.ones((1, 1)))
        out[kname] = lay
    lay = out['wide']
    d = np.sqrt(((img[..., None, :]-GREY[None, None])**2).sum(3)); dmin = d.min(2)
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    warm = lay & (r > b+40) & (r > 90)            # yellow/olive/brown/red left after the wide key
    print('==', tag)
    for v, (x0, x1, c) in WINX.items():
        m = lay[:, x0:x1]; ys, xs = np.nonzero(m)
        # drop tiny specks for the bbox
        lab, n = ndi.label(lay[:, x0:x1], np.ones((3, 3))); sz = ndi.sum(lay[:, x0:x1], lab, range(1, n+1))
        big = np.isin(lab, [j+1 for j in range(n) if sz[j] >= 200])
        ys, xs = np.nonzero(big)
        print(f' {v}: bbox x{x0+xs.min()}-{x0+xs.max()} y{ys.min()}-{ys.max()}  pieces>=200px: {[int(s) for s in sorted(sz[sz>=200], reverse=True)]}  specks<200px: {int((sz<200).sum())} ({int(sz[sz<200].sum())} px)')
        print(f'    rows below y840: {int(big[841:].any(1).sum())} (lowest y{ys.max()}), px below 840: {int(big[841:].sum())}; cross window: {int(lay[:, max(0,x0-60):x0].sum()+lay[:, x1:x1+60].sum())} px near cut lines')
        for (a, bb, cc, dd) in Q.MARKS[v]:
            for kname in ('is_key', 'wide'):
                k = int(out[kname][cc:dd+1, a:bb+1].sum())
                if k: print(f'    mark x{a}-{bb} y{cc}-{dd}: {k}/{(bb-a+1)*(dd-cc+1)} px kept after {kname}')
        rr = (lay[:, x0:x1] & big)
        pv = big; full = np.zeros_like(lay); full[:, x0:x1] = big
        print(f'    off-palette (>45 from greys/outline/blues): {int((full & (dmin > 45)).sum())}/{int(full.sum())}  warm (yellow/olive/brown/red) px kept: {int((full & warm).sum())}')
        wl, wn = ndi.label(full & warm, np.ones((3, 3))); ws = ndi.sum(full & warm, wl, range(1, wn+1))
        objs = ndi.find_objects(wl)
        lst = [(objs[j][1].start, objs[j][1].stop-1, objs[j][0].start, objs[j][0].stop-1, int(ws[j])) for j in range(wn) if ws[j] >= 8]
        print('    warm clusters >=8px (x0,x1,y0,y1,px):', lst[:20])
        holes = ndi.binary_fill_holes(full) & ~full
        hl, hn = ndi.label(holes); hs = ndi.sum(holes, hl, range(1, hn+1)); ho = ndi.find_objects(hl)
        print('    enclosed holes >=6px:', [(ho[j][1].start, ho[j][1].stop-1, ho[j][0].start, ho[j][0].stop-1, int(hs[j])) for j in range(hn) if hs[j] >= 6])
        if v != 'back':
            # face band profile: beard rows in the face columns
            cols = (228, 348) if v == 'front' else (788, 868)
            seg = full[:, cols[0]:cols[1]+1]
            for y0 in range(552, 662, 10):
                frac = seg[y0:y0+10].mean(0)
                cov = ''.join('#' if f > .5 else ('+' if f > .15 else '.') for f in frac[::5])
                print(f'    y{y0}-{y0+9} x{cols[0]}..{cols[1]} step5: {cov}')
        if v == 'front':
            mism = []
            for y0 in range(452, 992, 10):
                for xb in range(48, 288, 10):
                    a_ = full[y0:y0+10, xb:xb+10].mean() > .5; b_ = full[y0:y0+10, 566-xb:576-xb].mean() > .5
                    if a_ != b_: mism.append((xb, y0, 'L' if a_ else 'R'))
            print(f'    symmetry mismatched block pairs: {len(mism)}', mism[:40])
    return img, out

def render(tag, img, out):
    for v, (x0, x1, c) in WINX.items():
        xa, xb, ya, yb = c-150, c+150, 450, 880
        tiles = []
        for kname in ('is_key', 'wide'):
            m = out[kname][ya:yb, xa:xb]; cc = img[ya:yb, xa:xb].copy()
            yy, xx = np.mgrid[ya:yb, xa:xb]
            chk = np.where(((xx//5+yy//5) % 2)[..., None] == 0, 200, 235)
            cc = np.where(m[..., None], cc, chk)
            im = Image.fromarray(cc.astype(np.uint8)).resize(((xb-xa)*3, (yb-ya)*3), Image.NEAREST); d = ImageDraw.Draw(im)
            for gx in range(xa, xb):
                if gx % 10 == 8: d.line(((gx-xa)*3, 0, (gx-xa)*3, im.height), fill=(160, 160, 160))
            for gy in range(ya, yb):
                if gy % 10 == 2: d.line((0, (gy-ya)*3, im.width, (gy-ya)*3), fill=(160, 160, 160))
            for (a, bb, c1, d1) in Q.MARKS[v]:
                d.rectangle(((a-xa)*3, (c1-ya)*3, (bb-xa+1)*3, (d1-ya+1)*3), outline=(0, 200, 255), width=2)
            for yl in (582, 612, 642, 841):
                d.line((0, (yl-ya)*3, im.width, (yl-ya)*3), fill=(255, 140, 0))
            if v == 'front': d.line(((288-xa)*3, 0, (288-xa)*3, im.height), fill=(0, 200, 0), width=1)
            d.text((5, 5), f'{tag} {v} {kname} x{xa}-{xb} y{ya}-{yb}', fill=(0, 0, 0))
            tiles.append(im)
        o = Image.new('RGB', (tiles[0].width*2+12, tiles[0].height), 'white'); o.paste(tiles[0], (0, 0)); o.paste(tiles[1], (tiles[0].width+12, 0))
        o.save(R+f'qc/{tag}-keyed-{v}-3x.png')

if __name__ == '__main__':
    for tag in sys.argv[1:] or SHEETS:
        img, out = measure(tag); render(tag, img, out)
