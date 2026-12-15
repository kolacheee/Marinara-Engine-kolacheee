"""QC for r39 race hairstyles (hn ho hp hq hr + hr-attempt2-keep).
Run from r39-round9: ~/art-tools/venv/bin/python -I qc/qc_hairs.py [names]
Reuses keys/classify/pipeline from qc_ornaments.py; adds hair checks. Writes qc/<id>-hair-*.png and qc/hairs-metrics.json."""
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi
sys.path.insert(0, '/home/kolache/Downloads/figure-samples/r39-round9/qc')
import qc_ornaments as Q
R = Q.R
is_bg, is_key, wide = Q.is_bg, Q.is_key, Q.wide
GUIDE, HEAD_G = Q.GUIDE, Q.HEAD_G
HPAL = np.array([[0x3a, 0x3a, 0x40], [0x6e, 0x6e, 0x78], [0xa4, 0xa4, 0xae], [0xd8, 0xd8, 0xe0], [0x24, 0x16, 0x1f],
                 [0x18, 0x30, 0x80], [0x28, 0x48, 0xc0], [0x60, 0x88, 0xf0], [0xa8, 0xc0, 0xff]])
VW = {'front': (48, 528, 288), 'side': (528, 1008, 768), 'back': (1008, 1488, 1248)}
MARKS = Q.MARKS
# guide masks
G_yel = HEAD_G & is_key(GUIDE)


def bands(mask_cols):
    """list of (start,end) runs of True"""
    out = []; s = None
    for i, v in enumerate(mask_cols):
        if v and s is None: s = i
        if not v and s is not None: out.append((s, i-1)); s = None
    if s is not None: out.append((s, len(mask_cols)-1))
    return out


def run(name):
    img = np.array(Image.open(R+f'out/{name}.png').convert('RGB')).astype(int)
    H, W, _ = img.shape
    bg = is_bg(img); kw = wide(img)
    hair = ~bg & ~kw                       # layer after wide key
    hair_k = ~bg & ~is_key(img)            # layer after the game's key
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    mx = img.max(2); mn = img.min(2); sat = (mx-mn)/np.maximum(mx, 1); lum = img.mean(2)
    d = np.sqrt(((img[..., None, :]-HPAL[None, None])**2).sum(3)); dmin = d.min(2)
    warm = (r > b*1.18) & (r >= g) & (sat > .16)          # classify's skin test: brown/orange dummy remnants
    yel = (r > 150) & (g > 120) & (b < .45*g)               # yellow-ish leftovers that slip the key
    rep = {'name': name}
    for v, (x0, x1, cx) in VW.items():
        info = {}
        sl = np.zeros((H, W), bool); sl[:, x0-40 if x0 > 40 else 0:min(W, x1+40)] = True
        hv = hair & sl
        lab, n = ndi.label(hv, np.ones((3, 3)))
        sz = ndi.sum(hv, lab, range(1, n+1)) if n else np.array([])
        if n == 0: rep[v] = 'empty'; continue
        main = lab == 1+int(np.argmax(sz))
        ys, xs = np.nonzero(main)
        info['bbox'] = (int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max()))
        comps = []
        for k in np.argsort(-sz)[1:]:
            yy, xx = np.nonzero(lab == k+1)
            comps.append((int(sz[k]), int(xx.min()), int(xx.max()), int(yy.min()), int(yy.max()),
                          tuple(int(c) for c in np.median(img[lab == k+1], 0))))
        info['other_comps'] = [c for c in comps if c[0] >= 4][:25]
        info['n_other_ge4'] = len([c for c in comps if c[0] >= 4])
        allys, allxs = np.nonzero(hv)
        info['cross_window'] = int(((allxs < x0) | (allxs >= x1) | (allys < 192) | (allys >= 992)).sum())
        info['below960'] = int((allys >= 960).sum())
        # hairline
        if v == 'front':
            z = hv[521:642, 238:338]; yy, xx = np.nonzero(z)
            nk = hv[642:722, 248:328]; info['front_neck_covered_px'] = int(nk.sum())
            info['hairline_viol_px'] = int(z.sum())
            if len(yy): info['hairline_viol_bbox'] = (int(xx.min()+238), int(xx.max()+238), int(yy.min()+521), int(yy.max()+521))
            info['hair_low_edge_over_eyecols'] = {f'x{a}-{bb_}': int(np.nonzero(hv[:532, a:bb_+1].any(1))[0].max()) if hv[:532, a:bb_+1].any() else None
                                                    for a, bb_ in ((248, 277), (298, 327), (278, 297))}
        if v == 'side':
            z = hv[521:642, 789:1008]; yy, xx = np.nonzero(z)
            info['hairline_viol_px'] = int(z.sum())
            if len(yy): info['hairline_viol_bbox'] = (int(xx.min()+789), int(xx.max()+789), int(yy.min()+521), int(yy.max()+521))
            info['hair_low_edge_x789+'] = int(np.nonzero(hv[:532, 789:900].any(1))[0].max()) if hv[:532, 789:900].any() else None
            # forehead contact: for each row y in 400..531 where guide head exists, rightmost hair px vs drawn head front
            gap_rows = []; front_rows = []
            for y in range(380, 532, 2):
                grow = np.nonzero(HEAD_G[y, 528:1008])[0]
                if not len(grow): continue
                gfront = 528+grow.max()
                hrow = np.nonzero(hv[y, 700:1008])[0]
                if not len(hrow): continue
                hf = 700+hrow.max()
                # gap: magenta between hair front and drawn non-bg head to the right? check pixels just right of hair
                seg = bg[y, hf+1:gfront+1]
                if hf < gfront and seg.any():
                    # magenta right of hair front edge, before the guide head front: gap if non-bg follows it
                    after = ~bg[y, hf+1:gfront+6]
                    if after.any() and seg[:max(1, np.argmax(after))].any():
                        gap_rows.append((y, hf, int(seg.sum())))
                if hf > gfront+3: front_rows.append((y, hf, gfront))
            info['side_magenta_gap_rows'] = gap_rows[:20]; info['n_gap_rows'] = len(gap_rows)
            info['side_hair_in_front_of_profile'] = front_rows[:20]; info['n_front_rows'] = len(front_rows)
        # magenta inside the guide head silhouette (head eaten / hair gap on the head)
        mg = bg & HEAD_G & sl
        info['magenta_in_guide_head'] = int(mg.sum())
        if mg.any():
            ml, mn_ = ndi.label(mg)
            info['magenta_in_head_blobs'] = sorted([(int((ml == i).sum()), int(np.nonzero(ml == i)[1].min()), int(np.nonzero(ml == i)[1].max()),
                                                    int(np.nonzero(ml == i)[0].min()), int(np.nonzero(ml == i)[0].max())) for i in range(1, mn_+1)], reverse=True)[:8]
        # marks covered
        info['marks_covered'] = [((a, bb_, c, dd), int(hv[c:dd+1, a:bb_+1].sum())) for (a, bb_, c, dd) in MARKS[v] if hv[c:dd+1, a:bb_+1].sum()]
        # holes: enclosed non-hair pixels in the hair mass, split by bg vs key, outside guide head (=true holes) and inside
        fh = ndi.binary_fill_holes(main)
        hole = fh & ~main
        hl, hn = ndi.label(hole)
        holes = []
        for i in range(1, hn+1):
            m = hl == i; s = int(m.sum())
            if s < 6: continue
            yy, xx = np.nonzero(m)
            ing = (m & HEAD_G).sum()/s
            holes.append(dict(px=s, bbox=(int(xx.min()), int(xx.max()), int(yy.min()), int(yy.max())),
                              in_guide_head=round(float(ing), 2), bg=int((m & bg).sum()), key=int((m & kw).sum())))
        info['holes'] = sorted(holes, key=lambda h: -h['px'])[:15]
        # remnants: warm/yellow pixels that survive the wide key
        rem = hv & (warm | yel) & (lum > 52)
        info['remnant_px'] = int(rem.sum())
        if rem.any():
            rl, rn = ndi.label(ndi.binary_dilation(rem, np.ones((3, 3))))
            bl = []
            for i in range(1, rn+1):
                m = (rl == i) & rem
                if m.sum() < 4: continue
                yy, xx = np.nonzero(m)
                bl.append((int(m.sum()), int(xx.min()), int(xx.max()), int(yy.min()), int(yy.max()), tuple(int(c) for c in np.median(img[m], 0))))
            info['remnant_blobs'] = sorted(bl, reverse=True)[:12]
        # remnant with the game's is_key (hair_k minus hair)
        info['survive_is_key_not_wide_px'] = int((hair_k & ~hair & sl).sum())
        # palette
        info['hair_px'] = int(hv.sum())
        info['offpal_px'] = int((hv & (dmin > 45)).sum())
        info['offpal_pct'] = round(100*info['offpal_px']/max(1, info['hair_px']), 1)
        hue = np.degrees(np.arctan2(np.sqrt(3)*(g-b), 2*r-g-b)) % 360
        tinted = hv & (sat > .18) & (lum > 52) & ~((b > r*1.3) & (b > g*1.1))
        info['tinted_nonblue_px'] = int(tinted.sum())
        if tinted.any(): info['tinted_median'] = tuple(int(c) for c in np.median(img[tinted], 0))
        blue = hv & (b > r*1.3) & (b > g*1.1) & (sat > .3)
        info['blue_px'] = int(blue.sum())
        if blue.any():
            yy, xx = np.nonzero(blue); info['blue_bbox'] = (int(xx.min()), int(xx.max()), int(yy.min()), int(yy.max()))
        # grid
        e_x = (np.abs(np.diff(img, axis=1)).sum(2) > 60) & hv[:, 1:] & hv[:, :-1]
        e_y = (np.abs(np.diff(img, axis=0)).sum(2) > 60) & hv[1:] & hv[:-1]
        cx_ = np.bincount((np.nonzero(e_x)[1]+1) % 10, minlength=10); cy_ = np.bincount((np.nonzero(e_y)[0]+1) % 10, minlength=10)
        info['edge_x_mod10'] = cx_.tolist(); info['edge_y_mod10'] = cy_.tolist()
        info['grid_x_onphase_pct'] = round(100*cx_[8]/max(1, cx_.sum()), 1); info['grid_y_onphase_pct'] = round(100*cy_[2]/max(1, cy_.sum()), 1)
        # softness: share of hair-hair neighbour edges with small but nonzero difference (gradients)
        dd = np.abs(np.diff(img, axis=1)).sum(2)
        inner = hv[:, 1:] & hv[:, :-1]
        info['soft_edge_pct'] = round(100*((dd > 15) & (dd <= 60) & inner).sum()/max(1, ((dd > 15) & inner).sum()), 1)
        if v == 'front':
            bl = {}
            for y0 in range(192, 992, 10):
                for xb in range(48, 528, 10):
                    bl[(xb, y0)] = hv[y0:y0+10, xb:xb+10].mean() > .5
            mism = [(xb, y0, val) for (xb, y0), val in bl.items() if xb < 288 and (566-xb, y0) in bl and bl[(566-xb, y0)] != val]
            info['sym_mismatch'] = len(mism); info['sym_total_blocks'] = int(sum(bl.values()))
            info['sym_list'] = mism
        rep[v] = info
    # back view coverage: guide skull pixels (yellow in guide) in the back window not covered by hair
    by = G_yel[:, 1008:1488]
    yel_show = (G_yel & ~hair)[:, 1008:1488]
    rows = [y for y in range(192, 992) if by[y].any()]
    rep['back_skull_rows'] = (rows[0], rows[-1]) if rows else None
    rep['back_skull_uncovered_px'] = int(yel_show.sum())
    if yel_show.any():
        yy, xx = np.nonzero(yel_show)
        rep['back_uncovered_by_row'] = {int(y): int(c) for y, c in zip(*np.unique(yy//20*20, return_counts=True))}
    # pipeline: emulate load_head_key + split.hair
    for kname, key in (('is_key', is_key), ('wide', wide)):
        p = Q.pipeline(img, key)
        pr = {}
        for v in p:
            cls = p[v]['cls']; lab = p[v]['lab']; nn = p[v]['n']
            keep = np.zeros_like(cls, bool); dropped_hair = 0; dropped = []
            if nn:
                sz = ndi.sum(cls > 0, lab, range(1, nn+1)); big = 1+int(np.argmax(sz)); keep = lab == big
                for j in range(1, nn+1):
                    if j == big: continue
                    m = lab == j; hh = int(np.isin(cls[m], (2, 5)).sum())
                    if hh: dropped_hair += hh
                    if hh >= 3:
                        yy, xx = np.nonzero(m)
                        dropped.append((int(m.sum()), hh, int(xx.min()), int(xx.max()), int(yy.min()), int(yy.max())))
            c2 = np.where(keep, cls, 0)
            hm = np.isin(c2, (2, 5)); near = ndi.binary_dilation(hm, np.ones((3, 3)), iterations=2)
            l2, k2 = ndi.label((c2 == 9) & near | hm, np.ones((3, 3)))
            kk = np.zeros_like(hm)
            for j in range(1, k2+1):
                if (hm & (l2 == j)).any(): kk |= l2 == j
            # suspicious: hair-class cells whose colour is warm-ish/yellowish (dummy remnants read as hair)
            med = p[v]['med']
            mr, mg_, mb = med[..., 0], med[..., 1], med[..., 2]
            mmx = med.max(2); mmn = med.min(2); msat = (mmx-mmn)/np.maximum(mmx, 1)
            sus = kk & (c2 == 2) & (msat > .15)
            u, cnt = np.unique(cls[cls > 0], return_counts=True)
            pr[v] = dict(n_comp=int(nn), sizes=p[v]['sizes'][:6], cls_before=dict(zip(u.tolist(), cnt.tolist())),
                         dropped_hair_cells=dropped_hair, dropped_pieces=dropped[:10],
                         removed_by_hair_filter=int(((c2 > 0) & ~kk).sum()),
                         kept_cells=int(kk.sum()), kept_tinted_hair_cells=int(sus.sum()),
                         kept_tinted_where=[(int(x), int(y), tuple(int(c) for c in med[y, x])) for y, x in zip(*np.nonzero(sus))][:8])
            p[v]['keep'] = kk; p[v]['c2'] = c2
        rep['pipe_'+kname] = pr
        rep['_p_'+kname] = p
    return rep, img, hair, hair_k


def render(name, rep, img, hair, hair_k):
    for v, (x0w, x1w, cx) in VW.items():
        info = rep[v]
        if info == 'empty': continue
        x0, x1, y0, y1 = info['bbox']
        x0 = max(0, min(x0, cx-140)-20); x1 = min(1535, max(x1, cx+140)+20); y0 = max(0, min(y0, 430)-20); y1 = min(1023, max(y1, 640)+20)
        tiles = []
        for m, lbl in ((hair_k, 'is_key'), (hair, 'wide key')):
            c = img[y0:y1, x0:x1].copy()
            yy, xx = np.mgrid[y0:y1, x0:x1]
            chk = np.where(((xx//5 + yy//5) % 2)[..., None] == 0, 200, 235)
            c = np.where(m[y0:y1, x0:x1][..., None], c, chk)
            S = 3
            im = Image.fromarray(c.astype(np.uint8)).resize(((x1-x0)*S, (y1-y0)*S), Image.NEAREST)
            dr = ImageDraw.Draw(im)
            for gx in range(x0, x1):
                if gx % 50 == 8: dr.line(((gx-x0)*S, 0, (gx-x0)*S, im.height), fill=(170, 170, 170))
            for gy in range(y0, y1):
                if gy % 50 == 2: dr.line((0, (gy-y0)*S, im.width, (gy-y0)*S), fill=(170, 170, 170))
            for (a, b, cc, dd) in MARKS[v]:
                dr.rectangle(((a-x0)*S, (cc-y0)*S, (b-x0+1)*S, (dd-y0+1)*S), outline=(0, 200, 255), width=2)
            # hairline limit
            if v == 'front':
                dr.rectangle(((238-x0)*S, (521-y0)*S, (338-x0)*S, (531-y0)*S), outline=(255, 120, 0), width=1)
                dr.line(((288-x0)*S, 0, (288-x0)*S, im.height), fill=(0, 200, 0), width=1)
            if v == 'side':
                dr.line(((789-x0)*S, (521-y0)*S, (x1-x0)*S, (521-y0)*S), fill=(255, 120, 0), width=1)
            dr.line((0, (960-y0)*S, im.width, (960-y0)*S), fill=(255, 0, 0), width=1)
            ge = HEAD_G[y0:y1, x0:x1] & ~ndi.binary_erosion(HEAD_G[y0:y1, x0:x1])
            for gy, gx in zip(*np.nonzero(ge)):
                if (gx+gy) % 3 == 0: dr.point(((gx)*S+1, (gy)*S+1), fill=(255, 0, 0))
            dr.text((6, 6), f'{name} {v} {lbl}  x{x0}-{x1} y{y0}-{y1} grid 50px', fill=(0, 0, 0))
            tiles.append(im)
        out = Image.new('RGB', (tiles[0].width*2+12, tiles[0].height), 'white')
        out.paste(tiles[0], (0, 0)); out.paste(tiles[1], (tiles[0].width+12, 0))
        out.save(R+f'qc/{name}-hair-keyed-{v}-3x.png')
    rows = []
    for kname in ('is_key', 'wide'):
        p = rep['_p_'+kname]; tiles = []
        for v in ('front', 'side', 'back'):
            med = p[v]['med']; cls = p[v]['cls']; keep = p[v]['keep']
            c = np.where((cls > 0)[..., None], med, 255).astype(np.uint8)
            c[(cls > 0) & ~keep] = (255, 0, 0)
            im = Image.fromarray(c).resize((96*5, 160*5), Image.NEAREST)
            ImageDraw.Draw(im).text((4, 4), f'{name} {v} {kname} red=dropped', fill=(0, 0, 0))
            tiles.append(im)
        row = Image.new('RGB', (96*5*3+20, 800), 'white')
        for i, t in enumerate(tiles): row.paste(t, (i*(96*5+10), 0))
        rows.append(row)
    out = Image.new('RGB', (rows[0].width, 1610), 'white'); out.paste(rows[0], (0, 0)); out.paste(rows[1], (0, 810))
    out.save(R+f'qc/{name}-hair-pipeline-5x.png')


if __name__ == '__main__':
    allr = {}
    for n in sys.argv[1:] or ['hn', 'ho', 'hp', 'hq', 'hr', 'hr-attempt2-keep']:
        rep, img, hair, hair_k = run(n)
        render(n, rep, img, hair, hair_k)
        for k in ('_p_is_key', '_p_wide'): rep.pop(k)
        allr[n] = rep
    json.dump(allr, open(R+'qc/hairs-metrics.json', 'w'), default=str, indent=1)
    print('ok')
