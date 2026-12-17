"""Drawn outfit sheets (Codex edits of body-guide-*.png, colour-coded families) -> recolourable body frames."""
from scipy import ndimage as ndi
import numpy as np, json, colorsys
from PIL import Image
import render, heads, lattice
S = heads.S
WW, WH, K, YTOP, Y0 = 48*S, 96*S, 8//S, 28*S, 128
META = {k: [(x*S, y*S) for x, y in v] for k, v in json.load(open('out/body-guide-meta.json')).items()}
import os
if os.path.exists('out/mob-meta.json'):      # r40 mobility guides (cane / seated / chair / peg / arm); seated push frames stand in for the walk
    META.update({k: [(x*S, y*S) for x, y in v] for k, v in json.load(open('out/mob-meta.json')).items()})
    for d in ('side', 'front', 'back'):
        if f'seat-push-{d}' in META: META[f'seat-walk-{d}'] = META[f'seat-push-{d}']
MOBM = np.load('out/mob-masks.npz') if os.path.exists('out/mob-masks.npz') else {}
FAR = {k: np.kron(v, np.ones((S, S), np.uint8)) for k, v in np.load('out/body-guide-far.npz').items()} if os.path.exists('out/body-guide-far.npz') else {}
REF_L = {3: [50, 86, 122, 170], 4: [44, 76, 116, 170], 5: [52, 92, 128, 190], 6: [46, 84, 120, 180], 7: [70, 122, 160, 215], 8: [140, 186, 221, 248]}

def classify(rgb):
    """-> mat (1 skin,3 main,4 second,5 accent,6 leather,7 metal,8 white,9 dark), tone 0..3"""
    n = len(rgb); mat = np.zeros(n, int); tone = np.zeros(n, int)
    hsv = np.array([colorsys.rgb_to_hsv(*(c/255.)) for c in rgb]) if n else np.zeros((0, 3))
    h, s, v = hsv[:, 0]*360, hsv[:, 1], hsv[:, 2]; lum = rgb.mean(1)
    dark = (v < .22) | ((lum < 50) & (s < .4))
    grey = (s < .13) & ~dark
    skin = (h >= 10) & (h < 40) & (s < .72) & (s >= .13) & (v > .22)
    mat[:] = 3
    mat[(h >= 40) & (h < 75)] = 7
    mat[(h >= 14) & (h < 40) & ~skin] = 7                      # dark/saturated orange-yellow = metal shadow
    mat[(h >= 75) & (h < 160)] = 5
    mat[(h >= 160) & (h < 205)] = 6
    mat[(h >= 205) & (h < 275)] = 4
    mat[skin] = 1; mat[grey] = 8; mat[dark] = 9
    for m, ref in REF_L.items():
        k = mat == m
        tone[k] = np.argmin(np.abs(lum[k][:, None]-np.array(ref)[None]), 1)
    k = mat == 1
    if k.any():
        rel = lum[k]/np.median(lum[k]); tone[k] = np.where(rel > 1.1, 3, np.where(rel > .9, 2, np.where(rel > .72, 1, 0)))
    return mat, tone

HUE_NB = {3: (7,), 4: (6,), 5: (6, 7), 6: (4, 5), 7: (3, 5), 8: ()}     # neighbouring families on the hue wheel
def despeckle(mat):
    """dithered cloth whose hue straddles a family boundary reads as salt-and-pepper of two families: a cloth pixel
    with 6+ of its 8 neighbours in ONE other cloth family that borders it on the hue wheel joins that family"""
    from scipy import ndimage as ndi
    out = mat.copy()
    for _ in range(2):
        for m, nbs in HUE_NB.items():
            for nb in nbs:
                cnt = ndi.convolve((out == nb).astype(int), np.ones((3, 3), int), mode='constant')
                out[(out == m) & (cnt >= 6)] = nb
    # grey-green shading flecks inside white cloth (sleeves, shirts) come out as main/second: small pieces fully in
    # white are white in shadow
    # (QC sweep 12-16: red, teal and green flecks on white sleeves too, often on the sleeve's edge, so the outline
    # beside them counts as long as most of the rest is white; metal stays: buttons on shirts are metal)
    for _ in range(2):      # flecks joined to the vest/coat beside the sleeve: a cloth pixel mostly ringed by white is white
        cw = ndi.convolve((out == 8).astype(int), np.ones((3, 3), int), mode='constant')
        out[np.isin(out, (3, 4, 5, 6)) & (cw >= 5)] = 8
    # (QC17: blue flecks of backdrop colour along hands and forearms: small cloth pieces set in skin are skin)
    for k in (3, 4, 5, 6):
        lab, n = ndi.label(out == k, structure=np.ones((3, 3)))
        for j in range(1, n+1):
            c = lab == j
            if c.sum() > 2*S*S: continue
            ring = ndi.binary_dilation(c, np.ones((3, 3))) & ~c
            sk = (out[ring] == 1).mean()
            if sk >= .5 and sk+(out[ring] == 9).mean()+(out[ring] == 0).mean() >= .9: out[c] = 1
    for k in (3, 4, 5, 6):
        lab, n = ndi.label(out == k, structure=np.ones((3, 3)))
        for j in range(1, n+1):
            c = lab == j
            if c.sum() > 3*S*S: continue
            ring = ndi.binary_dilation(c, np.ones((3, 3))) & ~c
            w = (out[ring] == 8).mean()
            if w >= .7 or (w >= .45 and w+(out[ring] == 9).mean() >= .85): out[c] = 8
    return out
def harmonise(cells_by_sheet, ref='stand', keep=()):
    """walk sheets of one outfit drawn with a hue drift (a blue skirt gone cyan -> leather): a family that covers a
    real area in a walk sheet but is (nearly) absent from the stand sheet becomes its hue neighbour that the stand has"""
    if ref not in cells_by_sheet: return
    st = np.concatenate([m.ravel() for m, _ in cells_by_sheet[ref]]); cloth = np.isin(st, list(HUE_NB)).sum() or 1
    frac = {m: (st == m).sum()/cloth for m in HUE_NB}
    from scipy import ndimage as ndi
    for s_, cells in cells_by_sheet.items():
        if s_ == ref: continue
        al = np.concatenate([m.ravel() for m, _ in cells]); cl = np.isin(al, list(HUE_NB)).sum() or 1
        wf = {m: (al == m).sum()/cl for m in HUE_NB}
        for i, (m_, t_) in enumerate(cells):
            m2 = m_.copy()
            for m, nbs in HUE_NB.items():
                if m in keep or wf[m] <= 1.5*frac[m]+.02: continue    # keep: families the outfit really has more of in motion          # this family did not grow: nothing drifted into it
                for nb in nbs:
                    # inside one cloth area (bounded by outlines), the drifted pixels sit among the true family
                    lab, k = ndi.label(np.isin(m2, (m, nb)))
                    if not k: continue
                    cm = ndi.sum(m2 == m, lab, range(1, k+1)); cn = ndi.sum(m2 == nb, lab, range(1, k+1))
                    flip = [j+1 for j in range(k) if cn[j] > cm[j]]
                    m2[np.isin(lab, flip) & (m2 == m)] = nb
            cells[i] = (m2, t_)
        # same family drawn brighter or darker than in the stand sheet: match each family's tone shares to the stand's
        st_t = np.concatenate([t.ravel() for _, t in cells_by_sheet[ref]])
        al = np.concatenate([m.ravel() for m, _ in cells]); at = np.concatenate([t.ravel() for _, t in cells])
        for m in (3, 4, 5, 6, 7):
            a = at[al == m]; r = st_t[st == m]
            if len(a) < 200 or len(r) < 200: continue
            cdf_r = np.cumsum(np.bincount(r, minlength=4))/len(r); cdf_a = np.cumsum(np.bincount(a, minlength=4))/len(a)
            # walk tone t covers the quantile band (cdf_a[t-1], cdf_a[t]]; its centre picks the stand tone at that quantile
            lut = np.array([int(np.searchsorted(cdf_r, ((cdf_a[t-1] if t else 0)+cdf_a[t])/2)) for t in range(4)]).clip(0, 3)
            if (lut == np.arange(4)).all(): continue
            for i, (m_, t_) in enumerate(cells): cells[i] = (m_, np.where(m_ == m, lut[t_], t_))

def drift(img, guide, top=0):
    best = (1e18, 0, 0); g = ~heads.is_bg(guide); d = ~heads.is_bg(img)
    ys = slice(Y0+top, Y0+top+300)                      # bald head band (boots and heels change the feet)
    for dy in range(-16, 17, 2):
        for dx in range(-16, 17, 2):
            e = (np.roll(d, (-dy, -dx), (0, 1))[ys] ^ g[ys]).sum()
            if e < best[0]: best = (e, dx, dy)
    return best[1], best[2]

NECK = {}
NECK3D = None      # headless-3D neck and reshaped side neck were tried 12-14 and dropped: code-built necks look wrong
SIDE_NECK = False
def neck_specks(mat, tone, cx, py):
    """around the neck and collar the tool leaves small flecks of cloth colour (main/second/accent...) in the skin and
    in white collars: they read as dirt or dead pixels where the drawn neck meets the outfit. Small pieces that sit
    mostly in skin / white / outline take the colour of their surroundings."""
    y0, y1 = max(0, py-10*S), min(mat.shape[0], py+12*S); x0, x1 = max(0, cx-14*S), min(mat.shape[1], cx+14*S)
    sub = mat[y0:y1, x0:x1]; st = tone[y0:y1, x0:x1]
    comps = []
    for kk in (3, 4, 5, 6, 7):
        lab, n = ndi.label(sub == kk, structure=np.ones((3, 3)))
        comps += [(kk, lab == j) for j in range(1, n+1)]
    for kk, c in comps:      # main / second flecks may be bigger; accent and metal pieces in skin can be jewellery
        if c.sum() > (12*S if kk in (3, 4) else 8*S): continue
        ring = ndi.binary_dilation(c, np.ones((3, 3))) & ~c
        vals = sub[ring]
        if not len(vals) or np.isin(vals, (0, 1, 8, 9)).mean() < .6: continue
        nb = vals[np.isin(vals, (1, 8))]
        if not len(nb): continue
        k = np.bincount(nb).argmax(); sub[c] = k
        st[c] = int(np.median(st[ring & (sub == k)])) if (ring & (sub == k)).any() else 1
    # a white collar right under the chin shaded with cloth colour reads as a dirty jagged rim: shade it in white
    ya, yb, xa, xb = max(0, py-2*S), min(mat.shape[0], py+6*S), max(0, cx-8*S), min(mat.shape[1], cx+8*S)
    w = mat == 8
    if w[ya:yb, xa:xb].sum() >= 6*S*S:            # only where a white collar sits under the chin
        z = np.zeros_like(w); z[ya:yb, xa:xb] = True
        cl = z & np.isin(mat, (3, 4))
        wb = np.zeros_like(w)
        for k in range(1, 2*S+1): wb |= np.roll(w, -k, 0)          # white within 2 art px below
        top = cl & np.isin(np.roll(mat, 1, 0), (0, 1))               # cloth colour right under skin/empty: the rim
        mat[top & wb] = 9; tone[top & wb] = 0
        sh = cl & ~top & wb
        mat[sh] = 8; tone[sh] = 1
    return mat, tone

def load_sheet(path, name, strip_prop=False):
    """-> list of (mat, tone) per cell, 96x48 each. strip_prop: an outfit drawn on a mobility guide whose prop the image
    tool left as the orange placeholder (cane-o7 ...): the prop comes from its own sheet, so the placeholder goes."""
    img = np.array(Image.open(path).convert('RGB').resize((1536, 1024), Image.BOX)).astype(int)
    oimg = None; img0 = img.copy()
    if strip_prop:
        r, g, b = img[..., 0], img[..., 1], img[..., 2]
        om = (r > 190) & (g > 70) & (g < 175) & (b < 90) & (r-g > 60)
        img[om] = (255, 0, 255)
        oimg = np.full(img.shape, (255, 0, 255), int); oimg[om] = (255, 255, 255)   # where the sheet itself left the placeholder
    gp = f'out/body-guide-{name}.png'
    if not os.path.exists(gp): gp = f'out/mob-guide-{name}.png'
    guide = np.array(Image.open(gp).convert('RGB')).astype(int)
    dx, dy = drift(img, guide, max(0, (META[name][0][1]-YTOP-34*S)*K)); img = np.roll(img, (-dy, -dx), (0, 1))
    if oimg is not None: oimg = np.roll(oimg, (-dy, -dx), (0, 1)); img0 = np.roll(img0, (-dy, -dx), (0, 1))
    out = []
    for i, (nx, ny) in enumerate(META[name]):
        med, filled, _ = lattice.sample(img, heads.is_bg, i*WW*K, Y0, WW*K, WH*K, K, (i*WW*K+(nx-24*S)*K+K//2, Y0+(ny-YTOP)*K+K//2), (WH, WW), (nx-24*S, ny-YTOP))
        mat, tone = classify(med.reshape(-1, 3)); mat = mat.reshape(WH, WW); tone = tone.reshape(WH, WW)
        mat[~filled] = 0
        if strip_prop and f'{name}/{i}/prop' in MOBM:      # the placeholder's outline: dark pixels in the prop zone that
            # the zone is the 3D prop AND the orange the sheet actually left: the drawn cane can sit 1-2 art px off the
            # 3D mask (cane-o7 stand front: its outline survived as a dark line beside the cane, owner mark r40)
            _, ofill, _ = lattice.sample(oimg, heads.is_bg, i*WW*K, Y0, WW*K, WH*K, K, (i*WW*K+(nx-24*S)*K+K//2, Y0+(ny-YTOP)*K+K//2), (WH, WW), (nx-24*S, ny-YTOP))
            p3 = np.kron(MOBM[f'{name}/{i}/prop'], np.ones((S, S), np.uint8)) > 0      # (only orange near it: not a gold cape)
            pz = p3 | (ofill.reshape(WH, WW) & ndi.binary_dilation(p3, np.ones((3, 3)), iterations=4*S))
            zone = ndi.binary_dilation(pz, np.ones((3, 3)), iterations=4*S)
            # orange-ish cloth far from the cane (o7's apron highlights) was stripped too and left holes: outside the
            # prop zone the outfit is read from the untouched sheet
            m0, f0, _ = lattice.sample(img0, heads.is_bg, i*WW*K, Y0, WW*K, WH*K, K, (i*WW*K+(nx-24*S)*K+K//2, Y0+(ny-YTOP)*K+K//2), (WH, WW), (nx-24*S, ny-YTOP))
            mt0, tn0 = classify(m0.reshape(-1, 3)); mt0 = mt0.reshape(WH, WW); tn0 = tn0.reshape(WH, WW); mt0[~f0] = 0
            far = ~ndi.binary_dilation(pz, np.ones((3, 3)), iterations=2*S)
            mat = np.where(far, mt0, mat); tone = np.where(far, tn0, tone)
            pc = ndi.binary_dilation(pz, np.ones((3, 3)), iterations=S)
            mat[pc & (mat == 7)] = 0                       # placeholder shading read as metal by the hand
            for kk in (3, 4, 5, 6):                        # ...or as cloth inside the fist: small flecks ringed by skin are skin
                lab, n = ndi.label(pc & (mat == kk), structure=np.ones((3, 3)))
                for j in range(1, n+1):
                    c = lab == j
                    if c.sum() > 6*S*S: continue
                    ring = ndi.binary_dilation(c, np.ones((3, 3))) & ~c
                    if (mat[ring] == 1).mean() >= .4 and np.isin(mat[ring], (0, 1, 9)).mean() >= .8: mat[c] = 1; tone[c] = 1
                    elif np.isin(mat[ring], (0, 1, 9)).mean() >= .9: mat[c] = 9; tone[c] = 0     # the fist's lower rim
            near = ndi.binary_dilation((mat > 0) & (mat != 9), np.ones((3, 3)), iterations=S)   # outline nothing else
            mat[zone & (mat == 9) & ~near] = 0
            sk = np.nonzero((zone & (mat == 1)).any(1))[0]          # below the hand on the cane: thin upright strips
            y0s = sk.max()+1 if len(sk) else 0                       # (placeholder shading, its outline) go
            for y in range(y0s, mat.shape[0]):
                row = mat[y] > 0; x = 0
                while x < len(row):
                    if not row[x]: x += 1; continue
                    e = x
                    while e < len(row) and row[e]: e += 1
                    if e-x <= 3*S and zone[y, x:e].all(): mat[y, x:e] = 0
                    x = e
            for _ in range(2):                             # and specks of anything left in the zone, cut off by the above
                lab, n = ndi.label(mat > 0, structure=np.ones((3, 3)))
                if n < 2: break
                sz = ndi.sum(mat > 0, lab, range(1, n+1)); big = np.argmax(sz)+1
                for j in range(1, n+1):    # a foot cut off by the cane in front of its ankle is no speck (pin r39)
                    if j != big and sz[j-1] < 12*S*S and (zone[lab == j]).all(): mat[lab == j] = 0
        mat = despeckle(mat)
        lum = med.mean(2)
        for _ in range(3):      # far-side skin drawn greyish: dull grey next to skin is skin in shadow
            sk = np.zeros(mat.shape, bool)
            for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): sk |= np.roll(mat == 1, (sy, sx), (0, 1))
            m = (mat == 8) & (lum < 160) & sk
            mat[m] = 1; tone[m] = 0
        far = FAR.get(f'{name}/{i}')
        if far is not None:
            for part, mats in ((1, (1, 3, 4)), (2, (1, 4, 6))):
                fm = far == part; g = fm.copy()
                for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): g |= np.roll(fm, (sy, sx), (0, 1))
                g &= np.isin(mat, mats)
                if g.sum() > 6 and tone[g].mean() > 1.15: tone[g] = np.maximum(tone[g]-1, np.where(mat[g] == 1, 1, 0))
        if name.startswith('kid'): tone[mat == 1] = np.maximum(tone[mat == 1], 1)      # no near-black skin on small hands
        yy = np.arange(WH)[:, None]*np.ones((1, WW), int)
        # The mannequin's bald head and jaw go: everything bare (skin or line) above the guide's narrowest neck row.
        # Cutting one row above the pivot left the jaw as a wide slab under every chin.
        gcell = guide[Y0:Y0+WH*K, i*WW*K:(i+1)*WW*K].reshape(WH, K, WW, K, 3).transpose(0, 2, 1, 3, 4).reshape(WH, WW, K*K, 3)
        gf = (~heads.is_bg(gcell)).mean(2) >= .5
        p = ny-YTOP; cx = nx-24*S
        def run(row):
            if not gf[row, cx]: return 99
            a = cx
            while a > 0 and gf[row, a-1]: a -= 1
            b = cx
            while b < WW-1 and gf[row, b+1]: b += 1
            return b-a+1
        ws = [run(r) for r in range(p-S, p+5*S)]
        jb = p-S+int(np.argmin(ws))+1
        bare = np.isin(mat, (1, 9))
        col = (mat > 0) & ~bare
        nearcol = col.copy()
        for _ in range(S):
            q = nearcol.copy()
            for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): nearcol |= np.roll(q, (sy, sx), (0, 1))
        keep = (mat > 0) & ~(bare & (yy < jb) & ~(nearcol & (mat == 9)))
        keep &= ~((mat == 9) & (yy >= jb) & False)
        # coloured bits above the neck that are not part of the outfit (mannequin head outline drawn brownish)
        labc, nc = ndi.label(col & keep, structure=np.ones((3, 3)))
        for j in range(1, nc+1):
            if yy[labc == j].max() < jb+2*S: keep[labc == j] = False
        for _ in range(2):
            nbk = np.zeros_like(keep)
            for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): nbk |= np.roll(keep & (mat != 9), (sy, sx), (0, 1))
            keep &= ~((mat == 9) & ~nbk & (yy < jb+2*S))
        # stray specks above the shoulders that touch nothing
        lab, n = ndi.label(keep, structure=np.ones((3, 3)))
        if n > 1:
            sz = ndi.sum(keep, lab, range(1, n+1))
            for j in range(n):
                if sz[j] < 12*S and (yy[lab == j+1].max() < p+8*S): keep[lab == j+1] = False
        mat[~keep] = 0
        # the neck runs on up behind the head so no chin can leave a gap: repeat the top neck row upward
        a = cx
        for r0 in range(jb, jb+5*S):
            cs = [c for c in (cx, cx-1, cx+1, cx-2, cx+2, cx-3, cx+3) if mat[r0, c] == 1]
            if cs: break
        if cs:
            a = b = cs[0]; rowm = mat[r0]
            while a > 0 and rowm[a-1] == 1: a -= 1
            while b < WW-1 and rowm[b+1] == 1: b += 1
            a = max(a, cx-5*S); b = min(b, cx+5*S); tn = int(np.median(tone[r0, a:b+1]))
        else:                # collar right up to the chin: a short neck in shadow behind it
            a, b, tn = cx-3, cx+3, 1
        a = min(a, cx-2); b = max(b, cx+2)
        side = ('side' in name) or (name.endswith(('stand', 'idle')) and i == 1)
        nkey = f'{name}/{i}/mat'
        if NECK3D is not None and nkey in NECK3D:
            # the mannequin's own neck (headless 3D render: real shape, shading, outline) stands behind the drawn collar
            nm = np.kron(NECK3D[nkey], np.ones((S, S), np.uint8)); nt = np.kron(NECK3D[f'{name}/{i}/tone'], np.ones((S, S), np.uint8))
            yy2, xx2 = np.mgrid[0:WH, 0:WW]
            win = (yy2 >= p-S) & (yy2 < p+7*S) & (np.abs(xx2-cx) <= 5*S)
            lbn, _ = ndi.label((nm > 0) & win)
            seed = [lbn[r, cx] for r in range(p, p+4*S) if lbn[r, cx]]
            if seed:
                reg = (lbn == seed[0])
                put = reg & ((mat == 0) | (mat == 1) | ((mat == 9) & ~nearcol))
                mat[put] = nm[put]; tone[put] = np.clip(nt[put], 1, 4)
                top = min(np.nonzero((reg & (nm == 1)).any(1))[0])
                cs_ = np.nonzero(reg[top] & (nm[top] == 1))[0]
                for r in range(p-4*S, top):               # hidden behind the head: run the top skin row up so no chin can gap
                    for c in range(cs_.min()-1, cs_.max()+2):
                        if mat[r, c] in (0, 9) and not nearcol[r, c]:
                            inside = cs_.min() <= c <= cs_.max()
                            mat[r, c] = 1 if inside else 9
                            if inside: tone[r, c] = max(1, nt[top, c])
        else:
          if side and SIDE_NECK:
              # profile neck: not a pillar. 4 art px wide, leaning forward toward the skull, outlined, throat side in shadow
              b = min(b, a+4*S-1)
              ends = []
              for c in range(a-1, b+2):
                  end = p+8*S
                  for r in range(p, p+8*S):
                      if (mat[r:r+3, c] != 0).all(): end = r; break
                  ends.append(end)
              base = int(np.median(ends))
              for r in range(p-4*S, max(ends)):
                  sh = max(0, int(round((base-r)*.22)))
                  # back edge stays put, front edge leans: no row can open a gap against the drawn collar
                  for cc in range(a-1, b+sh+2):
                      e = ends[min(max(cc, a-1), b+1)-(a-1)]
                      if r >= e and cc <= b+1: continue
                      if not (0 <= cc < WW) or mat[r, cc] != 0: continue
                      if a <= cc <= b+sh: mat[r, cc] = 1; tone[r, cc] = max(1, tn-1) if cc >= b+sh-S+1 else tn
                      else: mat[r, cc] = 9
          else:
            for c in range(a-1, b+2):
              end = p+8*S
              for r in range(p, p+8*S):
                  if (mat[r:r+3, c] != 0).all(): end = r; break
              for r in range(p-4*S, end):
                  if mat[r, c] != 0: continue
                  if a <= c <= b: mat[r, c] = 1; tone[r, c] = tn
                  else: mat[r, c] = 9
        hole = ndi.binary_fill_holes(mat > 0) & (mat == 0)
        hole[:p-4*S] = False; hole[p+8*S:] = False; hole[:, :max(0, cx-6*S)] = False; hole[:, cx+6*S:] = False
        mat[hole] = 1; tone[hole] = tn
        if side and SIDE_NECK:
            # throat line: the drawn neck base flares forward into the chest while the neck above is straight, which makes
            # a sharp corner. One straight front edge from under the jaw to the foremost point of the base instead.
            win = np.zeros_like(mat, bool); win[p-4*S:p+8*S, max(0, cx-6*S):cx+9*S] = True
            lb, _ = ndi.label((mat == 1) & win)
            if lb[p, cx]:
                nk = lb == lb[p, cx]
                fr = {r: int(np.nonzero(nk[r])[0].max()) for r in range(p-S, p+8*S) if nk[r].any()}
                if fr:
                    r1 = max(fr, key=lambda r: (fr[r], r)); r0_ = p-S
                    if r1 > r0_+1 and fr[r1] > fr.get(r0_, fr[r1]):
                        x0_ = fr[r0_]
                        for r in range(r0_, r1+1):
                            if r not in fr: continue
                            tx = int(round(x0_+(fr[r1]-x0_)*(r-r0_)/(r1-r0_)))
                            for c in range(fr[r]+1, tx+1):
                                if mat[r, c] in (0, 9): mat[r, c] = 1
                            for c in range(x0_-S, tx+1):          # one calm shading: light neck, throat edge in shadow
                                if mat[r, c] == 1: tone[r, c] = max(1, tn-1) if c > tx-S else tn
                            if tx+1 < WW and mat[r, tx+1] == 0: mat[r, tx+1] = 9
        NECK[(name, i)] = (jb, a, cx)
        mat, tone = neck_specks(mat, tone, cx, p)
        # slivers of collar the tool drew up the neck (slim / tall bodies): thin cloth pieces above the shoulder line
        # that the drawn neck should cover; opened away, they go to skin when inside the neck, else empty
        zone = np.zeros(mat.shape, bool); zone[max(0, p-6*S):p+5*S, max(0, cx-9*S):cx+9*S] = True
        cloth = np.isin(mat, (3, 4, 5, 6, 7, 8))
        thick = ndi.binary_opening(cloth, np.ones((2*S+1, 2*S+1)))
        thin = cloth & ~ndi.binary_dilation(thick, np.ones((3, 3))) & zone
        # a sliver climbs the neck: pieces lying wholly below the pivot are a small drawn collar, not a sliver (owner pin
        # r45, gnome-g1 front: its white collar and the vest's shoulder tops were dropped and filled in as bare chest)
        lab_t, n_t = ndi.label(thin, structure=np.ones((3, 3)))
        for j in range(1, n_t+1):
            if yy[lab_t == j].min() > p: thin[lab_t == j] = False
        if thin.any():
            sk = ndi.binary_dilation(mat == 1, np.ones((3, 3)), iterations=S)
            mat[thin & sk] = 1; tone[thin & sk] = 1; mat[thin & ~sk] = 0
            dk = (mat == 9) & zone
            nb = ndi.binary_dilation((mat > 0) & (mat != 9), np.ones((3, 3)))
            mat[dk & ~nb] = 0
        out.append((mat, tone))
    return out, (dx, dy)

def colour_body(cell, pal):
    mat, tone = cell
    img = np.zeros((128*S, 96*S, 4), np.uint8); win = img[YTOP:YTOP+WH, 24*S:72*S]
    for m in (1, 3, 4, 5, 6, 7, 8):
        for t in range(4): win[(mat == m) & (tone == t)] = (*pal[m][t+1], 255)
    # dark lines take the outline colour of the commonest neighbouring material
    ys, xs = np.nonzero(mat == 9)
    for y, x in zip(ys, xs):
        c = {}
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            yy, xx = y+sy, x+sx
            if 0 <= yy < WH and 0 <= xx < WW and mat[yy, xx] not in (0, 9): c[mat[yy, xx]] = c.get(mat[yy, xx], 0)+1
        win[y, x] = (*(pal[max(c, key=c.get)][0] if c else (36, 22, 31)), 255)
    return img

def sway_head(h, s):
    # loose hair (hair + its outline, below the ear line, not touching skin) shears sideways: s px, tips 2s
    cls, tone = h
    if not s: return h
    sk = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): sk |= np.roll(np.isin(cls, (1, 10, 11, 12, 13)), (sy, sx), (0, 1))
    hr = cls == 2; nh = np.zeros(cls.shape, bool)
    for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): nh |= np.roll(hr, (sy, sx), (0, 1))
    loose = (hr | ((cls == 9) & nh)) & ~((cls == 9) & sk)
    ys = np.nonzero(hr.any(1))[0]; bot = ys.max()
    c2, t2 = cls.copy(), tone.copy()
    for y in range(heads.AY-5*S, cls.shape[0]):
        # the shear ramps in (no tear where the moving part starts, none where the tips start to move further) and the
        # trailing side keeps its hair, so nothing opens between face and hair (QC r39: wedge cut in walk frames 1 and 3)
        f = np.clip((y-(heads.AY-5*S))/(6*S), 0, 1)*(1+np.clip((y-(bot-6*S))/(4*S), 0, 1))
        k = int(round(s*S*f))
        m = loose[y]
        if not m.any() or not k: continue
        xs = np.nonzero(m)[0]; xd = np.clip(xs+k, 0, cls.shape[1]-1)
        free = ~np.isin(c2[y][xd], (1, 10, 11, 12, 13))
        c2[y][xd[free]] = cls[y][xs[free]]; t2[y][xd[free]] = tone[y][xs[free]]
        # the end of each run that moved away: its old outline pixel would now sit inside the hair -> hair shadow
        lead = xs[(np.roll(m, -1)[xs] == False)] if k > 0 else xs[(np.roll(m, 1)[xs] == False)]
        for x in lead:
            if c2[y][x] == 9 and 0 < x+np.sign(k)*1 < cls.shape[1] and c2[y][x+int(np.sign(k))] in (2, 9) and c2[y][x-int(np.sign(k))] == 2: c2[y][x] = 2; t2[y][x] = 0
    return c2, t2

def blink_head(h):
    # closed eyes: the lowest eye pixel of each column becomes a lash line, the rest skin
    from scipy import ndimage as ndi
    cls, tone = h[0].copy(), h[1].copy()
    lab, n = ndi.label(np.isin(cls, (10, 11)), structure=np.ones((3, 3)))
    for i in range(1, n+1):
        ys, xs = np.nonzero(lab == i)
        if len(ys) > 16*S*S: continue
        cls[lab == i] = 1; tone[lab == i] = 1
        yb = ys.max()
        for x in np.unique(xs): cls[yb-S+1:yb+1, x] = 9
    return cls, tone

def load_prop(path, name, kind):
    """r40 mobility prop sheet (cane / chair / peg / arm drawn over the bare mannequin) -> per cell dict with
    'back' and 'front' (mat, tone) layers and 'cut' (frame mask of body pixels the prop replaces).
    The 3D masks say where the prop is and which of its pixels are nearer than the body."""
    cells, dr = load_sheet(path, name); out = []
    key = {'cane': 'prop', 'chair': 'prop', 'peg': 'leg', 'arm': 'arm'}[kind]
    for i, (mat, tone) in enumerate(cells):
        up = lambda a: np.kron(a, np.ones((S, S), np.uint8)) > 0
        pm = up(MOBM[f'{name}/{i}/{key}'])
        zone = ndi.binary_dilation(pm, np.ones((3, 3)), iterations=2*S)
        if kind == 'arm':                          # a frame where the tool painted the hand as skin or the rod grey:
            mat = mat.copy(); tone = tone.copy()   # inside the forearm itself it is all metal
            inner = ndi.binary_dilation(pm, np.ones((3, 3)), iterations=S) & np.isin(mat, (1, 8))
            mat[inner] = 7
        p = zone & (mat > 0) & (mat != 1)          # the mannequin's own skin is not part of the prop
        if kind in ('cane', 'peg'):
            # sweep r44 (green fringe down the cane, dark red sliver behind the peg): canes and pegs are wood, metal and
            # outline only; the cloth / hair / white classes near them are the mannequin's shaded skin caught in the zone,
            # which the prop's colourway then painted (green, red) beside the shaft
            p &= ~np.isin(mat, (3, 4, 5, 8))
        if kind == 'arm':                          # nothing above the elbow: the upper arm stays the outfit's sleeve
            p[:np.nonzero(pm.any(1))[0].min()+S] = False
        core = p & (mat != 9)                      # outlines only where they touch the prop's own colours
        if kind == 'chair':
            # the tyres are drawn as thick near-black rings: an outline cut 1 px from the prop's colours tore them into a
            # ragged grey fringe (QC r42 "far wheel smear"); keep every dark pixel in the zone joined to the prop
            # (only THICK dark: thin 1-2 px dark lines there are the mannequin's own limb outlines -> streaks at the lap)
            dz = p & (mat == 9); near = dz & ndi.binary_dilation(core, np.ones((3, 3)), iterations=S)
            thick = ndi.binary_opening(dz, np.ones((3, 3)))
            dk, nd = ndi.label(core | near | thick, structure=np.ones((3, 3)))
            keepl = np.unique(dk[core]); p = np.isin(dk, keepl[keepl > 0])
            p |= dz & ndi.binary_dilation(p & thick, np.ones((3, 3)))
            # BRIEF15 #5 (side view: the front caster under the footplate a scatter of loose pixels): the caster's small dark
            # grey tyre was read as shaded skin (dropped) and cloth specks (painted in the colourway). A skin / cloth speck
            # of <= 4 art px set mostly in the prop's dark tyre pixels is tyre
            mat = mat.copy(); tone = tone.copy()
            lab, n = ndi.label(zone & np.isin(mat, (1, 3, 5)), structure=np.ones((3, 3)))
            for j in range(1, n+1):
                cm = lab == j
                if cm.sum() > 4*S*S: continue
                ring = ndi.binary_dilation(cm, np.ones((3, 3))) & ~cm
                if (ring & p & np.isin(mat, (8, 9))).sum() >= .5*ring.sum(): mat[cm] = 9; tone[cm] = 0; p |= cm
        else:
            p = core | (p & (mat == 9) & ndi.binary_dilation(core, np.ones((3, 3)), iterations=S))
        lab, n = ndi.label(p, structure=np.ones((3, 3)))
        if n:
            sz = ndi.sum(p, lab, range(1, n+1)); p = np.isin(lab, [j+1 for j in range(n) if sz[j] >= 6*S*S])
        if kind in ('cane', 'peg', 'arm', 'chair'):
            # sweep 12-16: the shaded side of a cane / peg and specks round the grip were read as cloth classes, so each
            # colourway painted them in its accent (a green or red stripe down one side of the cane, green flecks in the
            # hand, a green patch on the metal hand). Cane and arm are wood and metal only; on the peg only small specks go: they take the wood/metal beside them
            mat = mat.copy(); tone = tone.copy()
            # (chair: seat and backrest are class 4, tyres 8; class 3/5 specks on frame and wheels showed purple/red dots)
            odd, base = ((3, 5), (4, 6, 7, 8)) if kind == 'chair' else ((3, 4, 5, 8), (6, 7))
            lab, n = ndi.label(p & np.isin(mat, odd), structure=np.ones((3, 3)))
            for j in range(1, n+1):
                cm = lab == j
                if kind == 'peg' and cm.sum() > 4*S*S: continue
                if kind == 'chair' and cm.sum() > 4*S*S: p &= ~cm; continue     # lap residue drawn in the seat, not chair
                ring = ndi.binary_dilation(cm, np.ones((3, 3)), iterations=S) & p & np.isin(mat, base)
                if ring.any(): mat[cm] = np.bincount(mat[ring]).argmax(); tone[cm] = int(np.median(tone[ring]))
                else: p &= ~cm
            if n and kind != 'chair':   # (chair tyres are thick dark rings) an outline left with nothing to outline (it went round a dropped speck strip) goes too
                p &= ~((mat == 9) & ~ndi.binary_dilation(p & (mat != 9), np.ones((3, 3)), iterations=S))
        if kind == 'chair':
            # sweep 12-16: the tyres carried single light flecks (rim colour) scattered round the dark ring, which read as
            # a ragged, dotted tyre edge. A wood/metal fleck of <= 3 art px set in the dark tyre (or on its outer edge) becomes tyre
            lab, n = ndi.label(p & np.isin(mat, (6, 7)), structure=np.ones((3, 3)))
            for j in range(1, n+1):
                cm = lab == j
                if cm.sum() > 3*S*S: continue
                ring = ndi.binary_dilation(cm, np.ones((3, 3))) & ~cm; dk = (ring & p & (mat == 9)).sum()
                if dk >= .3*ring.sum() and dk+(ring & ~p).sum() >= .8*ring.sum(): mat[cm] = 9; tone[cm] = 0
        if kind == 'cane':
            # QC17: front views drew a grey metal cap at the TOP of the cane, under the hand, so it read upside down. The
            # metal cap is the ferrule at the foot: metal in the cane's top quarter is wood
            rows = np.nonzero(p.any(1))[0]
            if len(rows): top = np.zeros_like(p); top[:rows.min()+(rows.max()-rows.min())//4] = True; mat[p & top & (mat == 7)] = 6
        if kind == 'arm':
            # QC sweep 12-16: in one walk frame the tool shaded the whole metal forearm in its darkest tone, so the brass
            # hand came out dark red-brown (every other frame reads brass). A frame mostly in the darkest tone goes up one
            mt = p & (mat == 7)
            if mt.any() and (tone[mt] == 0).mean() > .45: tone[mt & (tone < 2)] = 2    # (QC18: +1 still read brown)
        if kind in ('cane', 'chair'):
            fr = ndi.binary_dilation(up(MOBM[f'{name}/{i}/front']), np.ones((3, 3)), iterations=S) & p
        else: fr = p
        bk = p & ~fr
        def lay(m): return (np.where(m, mat, 0), np.where(m, tone, 0))
        cut = None
        if kind == 'arm':      # the body's own forearm skin under the prosthesis goes (cloth stays, see figure())
            cut = np.zeros((128*S, 96*S), bool); cut[YTOP:YTOP+WH, 24*S:72*S] = ndi.binary_dilation(pm, np.ones((3, 3)), iterations=S)
        if kind == 'peg':      # the leg below the knee is gone: drop body pixels under the 3D shin+foot (2 px margin)
            cut = np.zeros((128*S, 96*S), bool)
            rows = np.nonzero(pm.any(1))[0]; lm = ndi.binary_dilation(pm, np.ones((3, 3)), iterations=S); lm[:rows.min()+3*S] = False
            # baggy trouser legs are wider than the 3D shin and hung on beside the peg (owner mark r40): below the knee,
            # everything nearer to the replaced shin than to the rest of the mannequin goes, up to 5 art px out
            gp = f'out/mob-guide-{name}.png'
            if os.path.exists(gp):
                gimg = np.array(Image.open(gp).convert('RGB')).astype(int)
                gcell = gimg[Y0:Y0+WH*K, i*WW*K:(i+1)*WW*K].reshape(WH, K, WW, K, 3).transpose(0, 2, 1, 3, 4).reshape(WH, WW, K*K, 3)
                r_, g_, b_ = gcell[..., 0], gcell[..., 1], gcell[..., 2]
                gor = ((r_ > 180) & (g_ > 60) & (g_ < 190) & (b_ < 90) & (r_-g_ > 50)).mean(2) >= .3
                gbody = ((~heads.is_bg(gcell)).mean(2) >= .5) & ~ndi.binary_dilation(gor | pm, np.ones((3, 3)), iterations=S)
                if gbody.any():
                    dl = ndi.distance_transform_edt(~(pm | gor)); do = ndi.distance_transform_edt(~gbody)
                    wide = (dl < do) & (dl <= 5*S); wide[:rows.min()+3*S] = False
                    lm |= wide
            cut[YTOP:YTOP+WH, 24*S:72*S] = lm
            core = np.zeros((128*S, 96*S), bool); core[YTOP:YTOP+WH, 24*S:72*S] = ndi.binary_dilation(pm, np.ones((3, 3)), iterations=S)
        else: core = None
        out.append(dict(back=lay(bk), front=lay(fr), cut=cut, core=core, kind=kind, n=int(p.sum())))
    return out, dr

DBG = False
def straight_neck(img, npx, d='front'):
    """front view, last word on the neck (pin r43 o6 'strange neck artifact'): between the jaw and the collar each side
    edge of the neck that borders AIR is set to one straight column (the median edge of the lower neck rows) with an S px
    outline: bulges are cut back, notches filled. Sides that border hair or cloth are left alone. Colour based, on the
    finished frame, so it cannot disagree with how the head, face and body layers were joined."""
    H, W = img.shape[:2]; cx = npx[0]
    c = img[..., :3].astype(int); R, G, B = c[..., 0], c[..., 1], c[..., 2]; al = img[..., 3] > 0
    skin = al & (R > G) & (G > B) & (R-B >= 40) & (R+G+B >= 200) & (B >= .35*R)
    dark = al & (R+G+B < 200)
    def span(r, x0):
        # the skin-or-outline run through x0 (shading lines inside the neck do not split it); its outermost SKIN pixels
        if not (skin[r, x0] or dark[r, x0]): return None
        a = x0
        while a-1 >= 0 and (skin[r, a-1] or dark[r, a-1]): a -= 1
        b = x0
        while b+1 < W and (skin[r, b+1] or dark[r, b+1]): b += 1
        sk = np.nonzero(skin[r, a:b+1])[0]
        if not len(sk) or (d == 'front' and not skin[r, x0]): return None
        return a+int(sk.min()), a+int(sk.max())
    sp = []; xc = cx
    for r in range(npx[1]-2*S, min(H-1, npx[1]+24*S)):
        ab = span(r, xc)
        if ab is None:
            if sp: break                     # the collar (or a tie) reaches the neck's middle
            continue
        if d == 'side' and sp and abs(ab[1]-sp[-1][1][1]) > 3*S: break     # the throat line jumps: collar/chest
        sp.append((r, ab))
        if d == 'side': xc = (ab[0]+ab[1])//2
    if DBG: print('SN0', d, npx, sp)
    if len(sp) < 4*S: return img
    low = sp[len(sp)//2:]
    w0 = np.median([b-a for _, (a, b) in low])
    aT0 = np.median([a for _, (a, b) in low]); bT0 = np.median([b for _, (a, b) in low])
    k = 0
    for i, (r, (a, b)) in enumerate(sp):     # jaw rows above: wider than the neck on BOTH sides (a bulge is one side);
        if (a < aT0-S and b > bT0+S) if d == 'front' else (r < npx[1]+S): k = i+1   # profile: the neck starts at the pivot
    neck = sp[k:-S]                        # the last rows carry the collar's own top outline: leave them
    for r, (a, b) in sp[k:]:                 # short dark blots inside the neck (skin on both sides, <= 3 px): skin
        x = a+1
        while x < b:
            if dark[r, x] and skin[r, x-1]:
                e = x
                while e < b and dark[r, e]: e += 1
                if skin[r, e] and e-x <= 3:
                    img[r, x:e] = img[r, x-1]; skin[r, x:e] = True; dark[r, x:e] = False
                x = e
            else: x += 1
    if DBG: print('SN', d, npx, [(r, ab) for r, ab in sp], 'k', k)
    if len(neck) < 2*S: return img
    low = neck[len(neck)//2:]
    up_ = neck[:len(neck)//2]
    ocs = {}
    for side in (-1, 1):
        for r, (a, b) in reversed(neck):
            x = (a if side < 0 else b)+side
            if dark[r, x]: ocs[side] = img[r, x].copy(); break
    if not ocs: return img
    for side in (-1, 1):
        ev = [(r, a if side < 0 else b) for r, (a, b) in low]
        if d == 'side' and len(ev) >= 3:      # profile necks lean: one straight (slanted) line through the lower rows
            m_, c_ = np.polyfit([r for r, _ in ev], [e for _, e in ev], 1)
            if abs(m_) > .6: m_, c_ = 0., float(np.median([e for _, e in ev]))
        else: m_, c_ = 0., float(np.median([e for _, e in ev]))
        oc = ocs.get(side, ocs.get(-side))
        if d == 'side' and side < 0: continue    # profile: only the throat; the nape meets hair / collar in many ways
        # sweep r44 (gnome-g1 front walk, 'blue dash' beside the jaw): when the lower rows on this side are the outfit's
        # open collar (bare skin reaching 2+ art px further out than the drawn neck above it), they are no neck edge
        # to line up with: filling the upper rows out to them built a skin block with a stroke of air under it
        if d == 'front' and up_ and side*(c_-np.median([a if side < 0 else b for _, (a, b) in up_])) >= 2*S: continue
        for r, (a, b) in neck:
            eT = int(round(m_*r+c_))
            e = a if side < 0 else b
            if abs(e-eT) > 2*S: continue          # only small bulges / notches are fixed: a bigger gap is a real shape
            # what lies outward of the drawn edge: skin/dark run, then it must reach air within 4S (else hair/cloth: skip)
            x = e+side
            lim = S+1+max(0, side*(eT-e))         # a notch: the outline beside it runs on to where the edge should be
            while 0 <= x < W and (dark[r, x] or skin[r, x]) and abs(x-e) <= lim: x += side
            if not (0 <= x < W) or al[r, x]: continue
            end = x                           # first air pixel outward
            inner = img[r, e].copy()
            if side*(e-eT) < 0:               # notch: skin out to the target edge
                for xx in range(e+side, eT+side, side): img[r, xx] = inner
            for xx in range(eT+side, end, side):
                img[r, xx] = oc if abs(xx-eT) <= S else 0
            for j in range(1, S+1):           # outline S px wide
                xx = eT+side*j
                if 0 <= xx < W: img[r, xx] = oc
    return img

def collar_pockets(img, npx, hair):
    """front view (pin r43 dwarf 'missing shoulder pixels'): outfits drawn on the bald dummy left NOTHING where the
    dummy's big head covered the collar; with our slimmer neck that shows as air between the neck and a collar or
    shoulder piece that rises beside it. Bottom up, under the jaw: an air run (<= 8S) with the neck on one side, a BODY
    pixel (not head/hair) on the other and paint under every pixel is filled with the cloth found below it; the top
    S rows of each filled column take the outline colour found below."""
    H, W = img.shape[:2]; cx = npx[0]
    y0, y1 = npx[1], min(H-2, npx[1]+16*S); x0, x1 = max(1, cx-18*S), min(W-1, cx+18*S)
    al = img[..., 3] > 0
    lum = img[..., :3].astype(int).sum(2)
    c = img[..., :3].astype(int); R, G, B = c[..., 0], c[..., 1], c[..., 2]
    skin = al & (R > G) & (G > B) & (R-B >= 40) & (lum >= 200) & (B >= .35*R)
    filled = np.zeros((H, W), bool)
    for r in range(y1, y0-1, -1):
        x = x0
        while x < x1:
            if al[r, x] or filled[r, x]: x += 1; continue
            a = x
            while x < x1 and not al[r, x] and not filled[r, x]: x += 1
            b = x-1                                   # air run a..b
            if a == x0 or x >= x1 or b-a+1 > 8*S: continue
            L, Rr = a-1, b+1
            if not all(al[r+1, xx] or filled[r+1, xx] for xx in range(a, b+1)): continue
            if hair[r, L] or hair[r, Rr] or abs((a+b)//2-cx) > 14*S: continue     # a gap beside hair is real air
            ru = r-S                                                                 # walls must rise: else it is sky over a shoulder
            if ru < 0 or not (al[ru, max(0, a-4*S):a+1].any() and al[ru, b:b+4*S+1].any()): continue
            for xx in range(a, b+1):
                src = None
                for k in range(1, 12*S):
                    if r+k < H and al[r+k, xx] and lum[r+k, xx] >= 200 and not filled[r+k, xx]: src = img[r+k, xx]; break
                if src is None:
                    for k in range(1, 12*S):
                        if r+k < H and al[r+k, xx]: src = img[r+k, xx]; break
                img[r, xx] = src; filled[r, xx] = True
    for xx in np.nonzero(filled.any(0))[0]:
        top = np.nonzero(filled[:, xx])[0].min()
        dk = None
        for k in range(1, 14*S):
            if top+k < H and al[top+k, xx] and not filled[top+k, xx] and lum[top+k, xx] < 200: dk = img[top+k, xx]; break
        if dk is not None:
            for yy in range(top, min(H, top+S)):
                if filled[yy, xx]: img[yy, xx] = dk
    return img

def neck_tidy(img, npx, pal):
    """under the chin (pins r39 on the tall/curvy walks): where the drawn neck meets the body's neck single dark
    pixels are left on the throat (a fleck between skin on both sides) and the outline grows a short spike that
    sticks out into the air. Pixel level (the head is drawn at full resolution), in a box below the jaw."""
    y0, y1 = npx[1]-S, min(img.shape[0]-S-1, npx[1]+12*S); x0, x1 = max(S, npx[0]-8*S), min(img.shape[1]-S-1, npx[0]+9*S)
    def sk(y, x):    # skin of head or body (the head's ramp is not the body's): warm, light enough, not gold
        r, g, b = (int(v) for v in img[y, x, :3])
        return img[y, x, 3] > 0 and r > g > b and r-b >= 60 and r+g+b >= 250 and b >= .38*r and g-b <= 70
    def dark(y, x): return img[y, x, 3] > 0 and int(img[y, x, :3].astype(int).sum()) < 180
    def air(y, x): return img[y, x, 3] == 0
    fix = []
    for y in range(y0, y1):
        for x in range(x0, x1):
            if not dark(y, x): continue
            if (sk(y, x-1) and sk(y, x+1)) or (sk(y-1, x) and sk(y+1, x)):          # fleck on the throat
                nb = [tuple(img[yy, xx]) for yy, xx in ((y, x-1), (y, x+1), (y-1, x), (y+1, x)) if sk(yy, xx)]
                fix.append((y, x, max(set(nb), key=nb.count)))
    for y, x, c in fix: img[y, x] = c
    # a dark dot up to S x S px inside the skin (pin r40: a fleck in the jaw shadow): the commonest skin round it
    y0 = max(S, npx[1]-12*S)     # also up the jaw, behind the face's front (mouth corners stay)
    box = img[y0:y1, x0:x1]; D = (box[..., 3] > 0) & (box[..., :3].astype(int).sum(2) < 180)
    D[:npx[1]-S-y0, npx[0]+2*S-x0:] = False
    lab, n = ndi.label(D)
    for j in range(1, n+1):
        c = lab == j
        if c.sum() > S*S: continue
        ys, xs = np.nonzero(c); ys = ys+y0; xs = xs+x0
        ring = [(yy, xx) for yy in range(ys.min()-1, ys.max()+2) for xx in range(xs.min()-1, xs.max()+2)
                if not (y0 <= yy < y1 and x0 <= xx < x1 and c[yy-y0, xx-x0])]
        if all(0 <= yy < img.shape[0] and 0 <= xx < img.shape[1] and sk(yy, xx) for yy, xx in ring):
            nb = [tuple(img[yy, xx]) for yy, xx in ring]; box[c] = max(set(nb), key=nb.count)
    for _ in range(S):               # spike: a run of at most S dark pixels in a column with air above, below and on one
        for y in range(y0, y1):      # side; S passes, as a spike can be S px wide
            for x in range(x0, x1):
                if not dark(y, x) or not air(y-1, x): continue
                yb = y
                while yb+1 < y1 and dark(yb+1, x): yb += 1
                if yb-y+1 > S or not air(yb+1, x): continue
                rr = range(y, yb+1)
                if all(air(r, x+1) for r in rr) or all(air(r, x-1) for r in rr): img[y:yb+1, x] = 0   # (pin r40: the jaw
                                                                                     # outline's end sticking out past the chin)
    # loose strands (pin r40, seated side walks): short outline strokes at the nape with air on both sides (above and
    # below, or left and right), left over where the drawn neck meets the body's slanted one
    sub = img[y0-S:y1+S, x0-S:x1+S]; A = sub[..., 3] == 0; D = (sub[..., 3] > 0) & (sub[..., :3].astype(int).sum(2) < 180)
    def both(ax):
        lo = np.zeros_like(A); hi = np.zeros_like(A)
        for k in range(1, S+1):
            lo |= np.roll(A, k, ax) & np.all([np.roll(D, j, ax) for j in range(1, k)] or [np.ones_like(A)], 0)
            hi |= np.roll(A, -k, ax) & np.all([np.roll(D, -j, ax) for j in range(1, k)] or [np.ones_like(A)], 0)
        return lo & hi
    thin = D & (both(0) | both(1)); thin[:S] = thin[-S:] = False; thin[:, :S] = thin[:, -S:] = False
    lab, n = ndi.label(thin, structure=np.ones((3, 3)))
    for j in range(1, n+1):
        c = lab == j
        if c.sum() <= 6*S*S: sub[c] = 0
    return img

def throat_cloth(cell, npx):
    """pin r40 (seated side): a light highlight at the base of the drawn neck was read as cloth and showed as a patch of
    the main colour on the throat. A small cloth piece just below the head pivot, mostly ringed by skin, is skin."""
    m = cell[0]; cy, cx = npx[1]-YTOP, npx[0]-24*S
    lab, n = ndi.label(np.isin(m, (3, 4)))
    win = lab[max(0, cy-2*S):cy+4*S, max(0, cx-6*S):cx+6*S]; out = None
    for j in set(np.unique(win)) - {0}:
        c = lab == j; ys, xs = np.nonzero(c)
        if len(ys) >= 20*S*S or ys.max() >= cy+8*S: continue
        ring = ndi.binary_dilation(c) & ~c & (m > 0)
        if not ring.any() or (m[ring] == 1).mean() < .5: continue
        if out is None: out = m.copy()
        out[c] = 1
    return cell if out is None else (out,) + tuple(cell[1:])
def strip_neck(cell, npx, hc):
    """sweep r44 ('or whatever layers keep causing the neck problems'): every body sheet draws its own bare neck, and every
    face sheet draws one too (down to ~8 art px under the jaw). Wherever the two disagree the body's shows beside the head's:
    thick necks, bulges, steps, a second outline, muscle lines. The face's neck is the neck: per row, the body's bare
    neck skin that sticks out past the face's neck into the air goes. Skin between the face's neck and the outfit (an
    open collar) stays, and so do bare shoulders (a row of skin much wider than the neck ends the strip)."""
    AY, AX = heads.AY, heads.AX; m = cell[0]; out = None
    r5 = AY+5*S; xs = np.nonzero(np.isin(hc[r5], (1, 9)))[0]
    if not len(xs): return cell
    runs = np.split(xs, np.nonzero(np.diff(xs) > 1)[0]+1); run = min(runs, key=lambda q: abs((q[0]+q[-1])/2-AX))
    hcx = (run[0]+run[-1])//2; nw = run[-1]-run[0]+1
    hb = AY
    while hb+1 < hc.shape[0] and hc[hb+1, hcx] in (1, 9): hb += 1
    dy, dx = npx[1]-AY-YTOP, npx[0]-AX-24*S      # head coords -> cell coords
    for hy in range(AY-6*S, hb):
        y = hy+dy
        if not 0 <= y < m.shape[0]: continue
        if hc[hy, hcx] not in (1, 9): continue
        hl = hcx
        while hl-1 >= 0 and hc[hy, hl-1] > 0: hl -= 1
        hr = hcx
        while hr+1 < hc.shape[1] and hc[hy, hr+1] > 0: hr += 1
        c = hcx+dx
        if not 0 <= c < m.shape[1]: continue
        if m[y, c] not in (1, 9):
            if m[y, c] == 0: continue
            break                                  # the collar
        a = c
        while a-1 >= 0 and m[y, a-1] in (1, 9): a -= 1
        b = c
        while b+1 < m.shape[1] and m[y, b+1] in (1, 9): b += 1
        if b-a+1 > 2.2*nw and hy > AY: break       # bare shoulders
        if a > 0 and m[y, a-1] == 0 and a < hl+dx:
            if out is None: out = m.copy()
            out[y, a:hl+dx] = 0
        if b+1 < m.shape[1] and m[y, b+1] == 0 and b > hr+dx:
            if out is None: out = m.copy()
            out[y, hr+dx+1:b+1] = 0
    return cell if out is None else (out,) + tuple(cell[1:])
def shoulder_gaps(cell, npx, hc):
    """sweep r44 (dwarf-d1 'missing shoulder pixels' x3): where the image tool's bald mannequin head was keyed out, the
    hood / collar around it kept notches of air: between the hood and the neck, and inside the hood's top edge. Around
    the shoulders (2 px above the pivot to 12 below), a run of air at most 4 art px wide with cloth on one side, cloth or
    the neck (body or face) on the other and cloth all along under it is filled with the cloth beside it; filled
    pixels with air above get the outline."""
    AY, AX = heads.AY, heads.AX; m = cell[0]; t = cell[1]
    dy, dx = npx[1]-AY-YTOP, npx[0]-AX-24*S
    ho = np.zeros(m.shape, bool)
    ys, xs = np.nonzero(hc > 0); ys = ys+dy; xs = xs+dx; k = (ys >= 0) & (ys < m.shape[0]) & (xs >= 0) & (xs < m.shape[1])
    ho[ys[k], xs[k]] = True
    CL = (3, 4, 5, 6, 7, 8, 13)
    y0 = npx[1]-YTOP; out = None; fill = np.zeros(m.shape, bool)
    for y in range(min(m.shape[0]-2, y0+12*S), max(0, y0-2*S)-1, -1):
        mm = m if out is None else out[0]
        air = (mm[y] == 0) & ~ho[y]
        x = 1
        while x < m.shape[1]-1:
            if not air[x] or air[x-1]: x += 1; continue
            e = x
            while e < m.shape[1]-1 and air[e]: e += 1
            w = e-x; L, R = mm[y, x-1], mm[y, e] if e < m.shape[1] else 0
            ok = 0 < w <= 4*S and (mm[y+1, x:e] > 0).all()
            if ok:
                lc = L in CL or (L == 9 and x >= 2 and mm[y, x-2] in CL); rc = R in CL or (R == 9 and e+1 < m.shape[1] and mm[y, e+1] in CL)
                lr = L > 0 or ho[y, x-1]; rr = R > 0 or ho[y, e]
                ok = lr and rr and (lc or rc)
            if ok:
                sx = (x-1 if L in CL else x-2) if lc else (e if R in CL else e+1)
                if out is None: out = [m.copy(), t.copy()]
                out[0][y, x:e] = mm[y, sx]; out[1][y, x:e] = t[y, sx]; fill[y, x:e] = True
            x = e
    if out is None: return cell
    for y, x in zip(*np.nonzero(fill)):
        if y >= S and not (out[0][y-S:y, x] > 0).all() and not ho[y-S:y, x].all(): out[0][y, x] = 9
    return (out[0], out[1]) + tuple(cell[2:])
def figure(cell, npx, head, d, pal, eye, sway=0, breath=0, blink=False, props=()):
    if d != 'back': cell = throat_cloth(cell, npx)
    if d != 'back' and head.get('_neck'): cell = strip_neck(cell, npx, sway_head(head[d], sway)[0])
    if head.get('_neck'): cell = shoulder_gaps(cell, npx, sway_head(head[d], sway)[0])
    img = colour_body(cell, pal)
    for pr in props:
        if pr.get('cut') is not None and pr['kind'] == 'arm':
            fm = np.zeros(img.shape[:2], np.uint8); fm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
            img[pr['cut'] & (fm == 1)] = 0
        elif pr.get('cut') is not None and not pr.get('covered'):     # 'covered': a long skirt hides the leg, keep it
            cut = pr['cut'].copy()
            # the drawn trouser leg / boot is wider than the 3D shin: per row, run the cut on outward through what is
            # still drawn next to it (front/back: anything up to 4 art px; profile: outline only, the far leg is close)
            rows = np.nonzero(cut.any(1))[0]
            fm0 = np.zeros(img.shape[:2], np.uint8); fm0[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
            for y in rows[2*S:] if len(rows) > 2*S else []:
                xs = np.nonzero(cut[y])[0]
                for x0_, step in ((xs.min()-1, -1), (xs.max()+1, 1)):
                    x = x0_
                    for k_ in range(4*S if d != 'side' else 3*S):
                        if not (0 <= x < img.shape[1]) or img[y, x, 3] == 0: break
                        if d == 'side' and k_ >= 2*S and fm0[y, x] != 9: break
                        cut[y, x] = True; x += step
            if pr['kind'] == 'peg' and pr.get('core') is not None:
                # sweep 12-16 (peg walk frames): the widened cut also took a wedge out of the OTHER leg where it passes
                # close to the peg (a diagonal notch in the far shin). A piece of the widened cut that sits on top of
                # body drawn below it, outside the cut (a shin running on down to its own foot), is that other leg: it stays
                al = img[..., 3] > 0; wide = cut & ~pr['core'] & al
                lab, n = ndi.label(wide, structure=np.ones((3, 3)))
                for j in range(1, n+1):
                    cm = lab == j; ys = np.nonzero(cm.any(1))[0]
                    below = ndi.binary_dilation(cm, np.ones((3, 3))) & al & ~cut
                    if (below & (np.arange(img.shape[0]) >= ys.max())[:, None]).sum() >= 2*S: cut &= ~cm
            img[cut] = 0
            pr = dict(pr, cut=cut)
            # the drawn boot/leg is wider than the 3D shin: its outline survives the cut as loose dark strokes. Around
            # the cut keep only dark pixels that still outline something, and drop small pieces cut off from the body.
            fm = np.zeros(img.shape[:2], np.uint8); fm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]; fm[pr['cut']] = 0
            zone = ndi.binary_dilation(pr['cut'], np.ones((3, 3)), iterations=4*S)
            near = ndi.binary_dilation((fm > 0) & (fm != 9), np.ones((3, 3)), iterations=S)
            img[zone & (fm == 9) & ~near] = 0
            alive = img[..., 3] > 0
            lab, n = ndi.label(alive, structure=np.ones((3, 3)))
            if n > 1:
                sz = ndi.sum(alive, lab, range(1, n+1))
                for j in range(n):
                    if sz[j] < 24*S*S and (zone & (lab == j+1)).any(): img[lab == j+1] = 0
        if pr['back'][0].any():
            bk = colour_body(pr['back'], {**pal, **pr.get('pal', {})}); m = (img[..., 3] == 0) & (bk[..., 3] > 0)
            if pr['kind'] == 'chair' and d == 'front':   # QC r41: push handles behind the head poked out beside the hair
                m[:npx[1]+S] = False                      # like headphones; seen from the front they hide behind head and hair
            if pr['kind'] == 'chair' and d == 'side':
                m[:npx[1]+5*S] = False     # (re-QC 12-16: see the front layer below)
            if pr['kind'] == 'chair' and d == 'front':
                # QC sweep 12-16: in the push frames the arms hide the backrest posts, so the push-handle grips were left
                # floating beside the shoulders (and came and went between frames). Small pieces of the chair's back
                # layer at shoulder height, cut off from the rest of the chair, go
                lab, n = ndi.label(m, structure=np.ones((3, 3)))
                for j in range(1, n+1):
                    cm = lab == j; ys = np.nonzero(cm.any(1))[0]
                    if ys.max() < npx[1]+14*S: m &= ~cm     # (QC17: any size; posts that reach the seat stay)
                m[:npx[1]+9*S] = False     # and the posts that do stay stop below the shoulder, as in the push frames
            img[m] = bk[m]
    if breath:                                   # chest and shoulders sink 1 px, the waist takes it up
        HIP = npx[1]+(16 if npx[1] < 75*S else 10)*S; img[S:HIP+S] = img[0:HIP].copy()
    hh = sway_head(head[d], sway)
    if blink: hh = blink_head(hh)
    if head.get('_neck') and d != 'back':     # a line drawn straight across the neck (the stub's lower edge, a jaw shadow
        hc_, ht_ = hh[0].copy(), hh[1].copy()  # band's border) shows as a choker where a body's collar sits lower
        h0 = hh[0]
        for y in range(heads.AY, hc_.shape[0]-3):
            for x in range(heads.AX-6*S, heads.AX+6*S):
                if h0[y, x] == 9 and (h0[y-3:y, x] == 1).any() and (h0[y+1:y+4, x] == 1).any() \
                        and h0[y, x-1] in (1, 9) and h0[y, x+1] in (1, 9) and (h0[y, x-2:x+3] == 9).sum() >= 4:
                    yb = y+1+int(np.argmax(h0[y+1:y+4, x] == 1)); hc_[y, x] = 1; ht_[y, x] = hh[1][yb, x]
        hh = (hc_, ht_) + tuple(hh[2:])
    hd = heads.colour_head(hh, pal, eye)
    y0, x0 = npx[1]-heads.AY+breath*S, npx[0]-heads.AX
    ys0, xs0 = max(0, -y0), max(0, -x0)
    sub = hd[ys0:min(hd.shape[0], 128*S-y0), xs0:min(heads.WW, 96*S-x0)]
    reg = img[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]]
    pre = img.copy()
    m = sub[..., 3] > 0
    if head.get('_behind') and d != 'back':     # hair drawn complete (no body in the guide): below the jaw it hangs BEHIND the body
        rows = (np.arange(ys0, ys0+sub.shape[0]) > heads.AY+S)[:, None]
        if d == 'side':                          # seen from the side, hair down the back lies over the back of neck and shoulder
            rows = rows & (np.arange(xs0, xs0+sub.shape[1]) >= heads.AX-3*S)[None, :]
        hide = rows & (reg[..., 3] > 0)
        if head.get('_neck'):                    # a drawn neck: behind the outfit, but in front of the body's own bare neck
            fm = np.zeros(img.shape[:2], np.uint8); fm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
            bm = fm[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]]
            bare = np.isin(bm, (1, 9)) & (np.abs(np.arange(xs0, xs0+sub.shape[1])-heads.AX) <= 7*S)[None, :]
            col = ndi.binary_dilation((bm > 0) & ~np.isin(bm, (1, 9)), np.ones((3, 3)))
            hide = hide & ~(bare & ~(col & (bm == 9)))
        if head.get('_beard') is not None and d in head['_beard']:   # a beard hangs IN FRONT of the neck and outfit
            bf = sway_head((head[d][0], head['_beard'][d].astype(int)), sway)[1] if sway else head['_beard'][d].astype(int)
            bf = (bf > 0) & (hh[0] > 0)
            hide = hide & ~bf[ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]]
        m = m & ~hide
    if d == 'back' and head.get('_beard') is not None and 'back' in head['_beard']:   # seen from behind, a beard that
        bf = head['_beard']['back'][ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]]          # shows beside the neck hangs in
        rows = (np.arange(ys0, ys0+sub.shape[0]) > heads.AY+S)[:, None]                # front of the chest: body covers it
        m = m & ~(bf & rows & (reg[..., 3] > 0))
    if head.get('_neck'):                        # in every view the drawn neck itself (not hair) goes behind the outfit
        hc = hh[0][ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]]
        hairz = ndi.binary_dilation(np.isin(hc, (2, 5)), np.ones((3, 3)))
        # sweep r44 (braids from behind, white specks): a thick outline between two strands is hair too, not neck; it
        # kept the outfit's white collar showing through. Outline runs with hair at both ends (<= 4 art px) join hairz.
        hr_ = np.isin(hc, (2, 5)); ol_ = hc == 9; lft = hr_.copy(); rgt = hr_.copy()
        for _ in range(4*S):
            lft = hr_ | (ol_ & np.roll(lft, 1, 1)); rgt = hr_ | (ol_ & np.roll(rgt, -1, 1))
        hairz |= ol_ & lft & rgt
        fm = np.zeros(img.shape[:2], np.uint8); fm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
        bm = fm[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]]
        outfit = ndi.binary_dilation((bm > 0) & ~np.isin(bm, (1, 9)), np.ones((3, 3))) & (bm > 0)
        below = (np.arange(ys0, ys0+sub.shape[0]) > heads.AY+S)[:, None]
        m = m & ~(below & ~hairz & outfit)
    reg[m] = sub[m]
    # the chin casts a 2 px shadow on the neck, so head and neck read as one form instead of two pasted parts
    hm = np.zeros(img.shape[:2], bool); hm[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]] = m
    if head.get('_neck'):
        # the drawn neck carries its own jaw shadow. Where bare body skin continues under its lower edge, carry the neck's
        # colour straight down so no line shows where the two meet.
        fmn = np.zeros(img.shape[:2], np.uint8); fmn[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
        hcl = np.zeros(img.shape[:2], np.uint8); hcl[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]] = np.where(m, hh[0][ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]], 0)
        for x in range(max(0, npx[0]-8*S), min(img.shape[1], npx[0]+8*S)):
            ys = np.nonzero(hcl[npx[1]:npx[1]+12*S, x] == 1)[0]
            if not len(ys): continue
            b = npx[1]+ys.max(); colr = img[b, x].copy()
            # a long body neck goes on below the drawn one: the stub's lower end is shaded dark (it was meant to sit in
            # a collar), so the neck below takes the colour of the drawn neck's middle and that dark end goes too
            below = 0
            while b+1+below < img.shape[0] and fmn[b+1+below, x] in (1, 9) and below < 6*S: below += 1
            if below >= 2*S and b-3*S > npx[1] and hcl[b-3*S, x] == 1:
                colr = img[b-3*S, x].copy()
                for r in range(b-2*S+1, b+1):
                    if hcl[r, x] == 1: img[r, x] = colr
            for r in range(b+1, min(img.shape[0]-3, b+8*S)):
                if hm[r, x]:      # the drawn neck's own bottom outline over bare body skin (long or thick body necks)
                    if hcl[r, x] == 9 and fmn[r, x] in (1, 9) and (fmn[r+1:r+3, x] == 1).any(): img[r, x] = colr; continue
                    break
                if fmn[r, x] == 9 and (fmn[r+1:r+3, x] == 1).any(): img[r, x] = colr; continue   # a stray line inside bare skin
                if fmn[r, x] != 1: break
                img[r, x] = colr
    if head.get('_neck') and d != 'back':
        # pin r41 (green-vest man, 'neck stilllll doesn't look right'): the body sheets draw their own neck, often wider
        # than the face sheet's drawn neck and not centred on it, in a darker tone with its own outline. Beside the head's
        # neck it showed as a second neck (a skin step on one side, a dark line on the other; on broad bodies a block on
        # both). One neck: the head's neck is carried out sideways to the body's neck outline, in its own edge colour.
        fmw = np.zeros(img.shape[:2], np.uint8); fmw[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
        hcw = np.zeros(img.shape[:2], np.uint8); hcw[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]] = np.where(m, hh[0][ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]], 0)
        xa, xb = max(1, npx[0]-9*S), min(img.shape[1]-1, npx[0]+9*S)
        # (cloud, after a QC pass: widening the head's neck out to the body's left the head neck's jaw-shadow band and
        # the body's muscle lines inside one wide slab). In FRONT view the head owns the neck: the body's own bare neck
        # and its lines beside the head's neck, above the cloth, go; skin in a neckline opening (cloth on both sides) stays.
        if d == 'front':
            # only in columns the head's neck never reaches (QC r41: removing body neck under a SHORT head neck
            # detached the head or opened holes); the body neck below a short head neck stays, in the head's columns
            band = hm[npx[1]:npx[1]+16*S]
            hc = band.any(0)
            cols = np.nonzero(hc[max(0, npx[0]-8*S):npx[0]+8*S])[0]
            if len(cols):
                L, R = max(0, npx[0]-8*S)+cols.min(), max(0, npx[0]-8*S)+cols.max()
                bot = npx[1]+int(np.nonzero(band.any(1))[0].max())
                # per row the head's own span (QC r42: the band-wide span took the JAW's width, so a broad body neck
                # stayed jaw-wide under a narrower head neck = a flare and step under the jaw corners)
                span = {}
                for r in range(npx[1]-6*S, min(img.shape[0], npx[1]+16*S)):
                    if r <= bot and hm[r, npx[0]]:
                        a = npx[0]
                        while a-1 >= 0 and hm[r, a-1]: a -= 1
                        b = npx[0]
                        while b+1 < hm.shape[1] and hm[r, b+1]: b += 1
                        span[r] = (a, b)
                    else: span[r] = span.get(r-1, (L, R)) if r > bot else (L, R)
                for x in range(max(0, npx[0]-12*S), min(img.shape[1], npx[0]+12*S)):
                    for r in range(npx[1]-6*S, min(img.shape[0], npx[1]+16*S)):
                        if span[r][0] <= x <= span[r][1]: continue
                        if fmw[r, x] not in (0, 1, 9): break
                        if fmw[r, x] in (1, 9) and not hm[r, x]:
                            row = fmw[r, max(0, x-20*S):x+20*S+1]; c = ~np.isin(row, (0, 1, 9)); k = min(x, 20*S)
                            if c[:k].any() and c[k+1:].any(): continue
                            img[r, x] = 0
                # below the head's neck the body's neck carries on in the head's columns: give it side outlines where
                # its old (wider) outline went
                L, R = span[bot]
                for r in range(bot+1, min(img.shape[0], npx[1]+16*S)):
                    for xe, xi in ((L, L+1), (R, R-1)):
                        if img[r, xe, 3] > 0 and fmw[r, xe] in (1, 9) and img[r, xe-1 if xe == L else xe+1, 3] == 0:
                            img[r, xe] = img[bot, xe] if hm[bot, xe] else img[r, xe]
        for r in range(npx[1], min(img.shape[0], npx[1]+14*S)) if d != 'front' else ():
            row = hm[r, xa:xb]
            if not row[npx[0]-xa]: continue
            L = npx[0]
            while L-1 >= xa and hm[r, L-1]: L -= 1
            R = npx[0]
            while R+1 < xb and hm[r, R+1]: R += 1
            if R-L > 10*S or np.isin(hcw[r, L:R+1], (2, 5)).any(): continue     # jaw or hair rows, not the bare neck
            sk = np.nonzero(hcw[r, L:R+1] == 1)[0]
            if not len(sk): continue
            for edge, step, inner in ((L, -1, L+sk.min()), (R, 1, L+sk.max())):
                run = []; x = edge+step
                while xa <= x < xb and not hm[r, x] and img[r, x, 3] > 0 and fmw[r, x] in (1, 9): run.append(x); x += step
                if not run: continue
                if len(run) > 3*S:
                    # the body's neck sticks far out past the head's (walk frames where the head sways off the body neck,
                    # QC r42 dwarf walk "skin spur"): the head owns the neck, so the body's stray strip goes
                    for xx in run: img[r, xx] = 0
                    continue
                keep = run[-1] if fmw[r, run[-1]] == 9 and (img[r, run[-1]+step, 3] == 0 or fmw[r, run[-1]+step] == 0) else None
                colr = img[r, inner].copy()
                for xx in run + ([edge] if hcw[r, edge] == 9 else []):
                    if xx != keep: img[r, xx] = colr
        if d == 'side':
            # pin r43 (dwarf-d2 walk, 'weird neck'): some side sheets kept the guide mannequin's chin, a skin ledge 2-3 px
            # out in front of the throat just under the pivot. In profile the throat is the head's own drawn edge: body
            # skin or outline in front of it, joined to it, in the first rows under the jaw, goes
            xe = ol_ = None
            for r in range(npx[1]-2*S, min(img.shape[0], npx[1]+12*S)):
                xs = np.nonzero(hm[r, npx[0]:npx[0]+12*S])[0]
                if len(xs) and (hcw[r, npx[0]:npx[0]+12*S] == 1).any():
                    xe = npx[0]+xs.max(); ol_ = img[r, xe].copy() if hcw[r, xe] == 9 else ol_
                    x = xe+1
                elif xe is not None and r > npx[1]:
                    # (pin r43b, dwarf-d1 walk) under the head's drawn neck the body's neck runs on to the collar and
                    # bulges out past the throat line: it keeps the throat line (outline at the head's last edge) down
                    # to the first cloth in the row
                    if np.isin(fmw[r, npx[0]-4*S:xe+1], (0, 1, 9), invert=True).any(): break
                    if fmw[r, xe] not in (1, 9) or img[r, xe, 3] == 0: continue
                    if ol_ is not None: img[r, xe] = ol_
                    x = xe+1
                else: continue
                while x < img.shape[1] and not hm[r, x] and img[r, x, 3] > 0 and fmw[r, x] in (1, 9): img[r, x] = 0; x += 1
        if d == 'side':
            # side view: where the widened neck meets the body's nape/trapezius the back edge was left as bare light skin
            # (no outline; QC r42 "skin stub behind the nape"): the back-most pixel of each neck row gets the head's outline
            xl = max(0, npx[0]-14*S); ol = None
            for r in range(npx[1], npx[1]+6*S):
                xs = np.nonzero(img[r, xl:npx[0], 3] > 0)[0]
                if len(xs) and hm[r, xl+xs[0]] and hcw[r, xl+xs[0]] == 9: ol = img[r, xl+xs[0]].copy(); break
            if ol is not None:
                for r in range(npx[1]+S, min(img.shape[0], npx[1]+14*S)):
                    xs = np.nonzero(img[r, xl:npx[0], 3] > 0)[0]
                    if not len(xs): continue
                    x = xl+xs[0]
                    if not ((hm[r, x] and hcw[r, x] == 1) or (not hm[r, x] and fmw[r, x] in (1, 9))): continue   # bare skin (or an outline the neck carry painted over)
                    if int(img[r, x, :3].astype(int).sum()) >= 200: img[r, x] = ol
        if d == 'side':
            # art pixels are SxS blocks; around the neck a spur 1-2 rows thick sticking out into the air (left by the
            # per-row neck carry where the head's neck and the body's collar disagree) or a notch 1-2 rows thick cut into
            # it is never drawn art (QC r42 dwarf/muscular side + walk frames). Opening/closing with a 3x3 square in a box
            # round the neck; hair is left alone (thin strands are real)
            ya, yb = npx[1]+S, min(img.shape[0]-1, npx[1]+14*S); xl2, xr2 = max(1, npx[0]-14*S), min(img.shape[1]-1, npx[0]+14*S)
            al = img[..., 3] > 0; hair = hm & np.isin(hcw, (2, 5))
            op = ndi.binary_opening(al, np.ones((3, 3))); cl = ndi.binary_closing(al, np.ones((3, 3)))
            box = np.zeros_like(al); box[ya:yb, xl2:xr2] = True
            img[box & al & ~op & ~hair & np.isin(fmw, (0, 1, 9))] = 0     # skin and outline only, cloth ties stay
            fill = box & cl & ~al
            for y, x in zip(*np.nonzero(fill)):
                for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                    if al[y+dy, x+dx]: img[y, x] = img[y+dy, x+dx]; break
        # the body neck's own side outlines run on down into an open collar (a V of bare skin under the head's neck):
        # an outline pixel there with bare skin on both sides is not an edge of anything and takes the skin beside it
        for r in range(npx[1], min(img.shape[0], npx[1]+20*S)):
            for x in range(xa+2, xb-2):
                if hm[r, x] or fmw[r, x] != 9: continue
                for w_ in (1, 2):
                    if fmw[r, x-1] == 1 and fmw[r, x+w_] == 1 and (fmw[r, x:x+w_] == 9).all() and not hm[r, x-1]:
                        img[r, x:x+w_] = img[r, x-1]; break
    if head.get('_neck') and d != 'back':
        # (cloud, same pin, close-up check) under the jaw corners the jaw's bottom outline ends in short dark runs where
        # the head's own neck used to start; with the neck carried out wide they float as two dark ticks inside the neck.
        # A dark run of <= 3 px in the first rows under the jaw with light skin on both ends takes the skin outside it.
        sk = set(tuple(c) for c in pal[1][1:])
        def light(y, x): return img[y, x, 3] > 0 and tuple(img[y, x, :3]) in sk
        for r in range(npx[1], min(img.shape[0], npx[1]+4*S)):
            x = max(2, npx[0]-12*S)
            while x < min(img.shape[1]-4, npx[0]+12*S):
                if hcw[r, x] == 9 and light(r, x-1):
                    e = x
                    while e < x+4 and hcw[r, e+1] == 9: e += 1
                    if light(r, e+1): img[r, x:e+1] = img[r, x-1] if abs(x-npx[0]) > abs(e-npx[0]) else img[r, e+1]
                    elif img[r, e+1, 3] == 0 and e > x: img[r, x:e] = img[r, x-1]     # run ends at the silhouette: keep its edge pixel
                    x = e+1
                else: x += 1
    for x in ([] if head.get('_neck') else range(max(0, npx[0]-7), min(img.shape[1], npx[0]+8))):
        ys = np.nonzero(hm[npx[1]-4*S:npx[1]+8*S, x])[0]
        if not len(ys): continue
        b = npx[1]-4*S+ys.max()
        for r in (b+1, b+2):
            if r >= img.shape[0] or hm[r, x]: break
            for t in (4, 3, 2):
                if tuple(img[r, x, :3]) == tuple(pal[1][t]): img[r, x, :3] = pal[1][t-1]; break
    for pr in props:            # props nearer than the body; a metal arm stays under the sleeve cloth
        fr = colour_body(pr['front'], {**pal, **pr.get('pal', {})}); m = fr[..., 3] > 0    # own colourway (r34.PROP_WAYS)
        if pr['kind'] == 'arm':
            # pin r39: it showed through sleeves (cuffs drawn in other materials, outline): it only ever replaces the
            # visible hand / bare arm: the drawn skin and the outline round it (not where that outline meets cloth)
            bm = np.zeros(m.shape, np.uint8); bm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
            sk = bm == 1
            m &= sk | ((bm == 9) & ndi.binary_dilation(sk, np.ones((3, 3))) & ~ndi.binary_dilation(np.isin(bm, (3, 4, 5, 6, 7, 8)), np.ones((3, 3))))
        if pr['kind'] == 'chair' and d == 'side':
            # re-QC 12-16: the drawn push handle sits at a different height in every push frame (or is missing), so it
            # flickered behind the head; in profile the chair now stops at the backrest top, the same row in every frame
            m[:npx[1]+5*S] = False
        if pr['kind'] == 'chair' and d == 'side':
            # pin r41 'dress is somehow getting layered over the wheelchair': the 3D masks call a chair pixel 'front' only
            # where it is nearer than the 3D mannequin, but the drawn lap and skirt reach past the mannequin, so the near
            # wheel and frame went behind them. Seen in profile the person sits between the two side frames: the near
            # frame and wheel (and the far one, which lies right behind it) are all in front of the body.
            bkc = colour_body(pr['back'], {**pal, **pr.get('pal', {})}); bk = (bkc[..., 3] > 0) & ~m
            if bk.any(): fr = np.where(bk[..., None], bkc, fr); m = m | bk
            m[:npx[1]+5*S] = False
            # BRIEF15 #6 (seat-o3 side: no shoes on the footplate, the skirt just ended there): the drawn shoes lie over the
            # footplate and the near frame was painted across them. The shoes (leather in the body's lowest 8 art px) and
            # the outline round them rest on top of the plate
            bm = np.zeros(m.shape, np.uint8); bm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]; rb = np.nonzero(bm.any(1))[0]
            if len(rb):
                low = (np.arange(m.shape[0]) >= rb.max()-8*S)[:, None]; sh = (bm == 6) & low
                m &= ~(sh | ((bm == 9) & low & ndi.binary_dilation(sh, np.ones((3, 3)), iterations=S)))
        if pr['kind'] == 'chair' and d != 'back':    # hands and bare forearms on the rims stay in front of the chair
            # (not seen from behind: there the arms are behind the backrest, pin r41 'arms phase through wheelchair')
            bm = np.zeros(m.shape, np.uint8); bm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]; m &= ~(bm == 1)
        if pr['kind'] == 'chair' and d == 'front':
            # pin r41 'legs are underneath the wheelchair': the seat's front rail and the footrest bar were painted across
            # the thighs and shins. Seen from the front the legs hang in front of them: below the waist the drawn body wins
            # (the wheels and side frames lie outside the legs, so they still show beside them)
            bm = np.zeros(m.shape, np.uint8); bm[YTOP:YTOP+WH, 24*S:72*S] = cell[0]
            m &= ~((bm > 0) & (np.arange(m.shape[0]) >= npx[1]+18*S)[:, None])
        img[m] = fr[m]
    for pr in props:
        if pr['kind'] != 'cane': continue
        # QC sweep 12-16 (cane woman walk): taking the drawn cane out of the skirt left a 1-2 px slit of air between the
        # cane and the cloth beyond it, so a scrap of skirt floated beside the cane. A short air run with the cane on
        # one side and cloth on the other is the skirt carrying on behind the cane: it takes the cloth's colour
        cm = np.zeros(img.shape[:2], bool)
        for lay in ('front', 'back'):
            cm[YTOP:YTOP+WH, 24*S:72*S] |= pr[lay][0] > 0
        al = img[..., 3] > 0
        cm = ndi.binary_dilation(cm, np.ones((3, 3)), iterations=S) & al     # with the cane's own drawn outline
        # a scrap of skirt that hangs on the far side of the cane, held to the figure only by the cane, floats: it goes
        lab, n = ndi.label(al & ~cm, structure=np.ones((3, 3)))
        if n > 1:
            sz = ndi.sum(al & ~cm, lab, range(1, n+1)); big = int(np.argmax(sz))+1
            touch = ndi.binary_dilation(cm, np.ones((3, 3)))
            for j in range(1, n+1):
                cj = lab == j
                if j != big and sz[j-1] < 60*S*S and (touch & cj).any() \
                        and np.nonzero(cj.any(1))[0].max() < np.nonzero(al.any(1))[0].max()-10*S: img[cj] = 0   # not a foot
            al = img[..., 3] > 0
        for y in np.nonzero(cm.any(1))[0]:
            for x in np.nonzero(cm[y])[0]:
                for step in (-1, 1):
                    if cm[y, x+step] or al[y, x+step]: continue
                    k = 1
                    while k <= 2*S and 0 <= x+step*k < img.shape[1] and not al[y, x+step*k]: k += 1
                    e = x+step*k
                    if k > 2*S or not (0 <= e < img.shape[1]) or cm[y, e] or not al[y, e]: continue
                    if int(img[y, e, :3].astype(int).sum()) < 180:      # an outline: take the cloth just past it
                        e2 = e+step
                        if not (0 <= e2 < img.shape[1]) or not al[y, e2] or cm[y, e2]: continue
                        colr = img[y, e2].copy()
                    else: colr = img[y, e].copy()
                    for kk in range(1, k): img[y, x+step*kk] = colr
    if d == 'side' and any(pr['kind'] == 'chair' for pr in props):
        # QC r42 seated side views: thin dark strokes (the mannequin's arm/lap outlines the outfit drawing left in the
        # air) stick out from chest and lap. Dark pixels outside any 3x3 solid patch with mostly air round them go,
        # tip first; hair is left alone
        hair_m = np.zeros(img.shape[:2], bool); hair_m[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]] = np.isin(hh[0][ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]], (2, 5)); hair_m &= hm
        for _ in range(4):
            al = img[..., 3] > 0; dk = al & (img[..., :3].astype(int).sum(2) < 180) & ~hair_m
            nb_air = ndi.convolve((~al).astype(int), np.ones((3, 3), int), mode='constant', cval=1)
            kill = dk & ~ndi.binary_opening(al, np.ones((3, 3))) & (nb_air >= 5)
            if not kill.any(): break
            img[kill] = 0
    if d != 'back': img = neck_tidy(img, npx, pal)
    if d in ('front', 'side') and head.get('_neck'): img = straight_neck(img, npx, d)
    if d == 'front' and head.get('_neck'): hair_px = np.zeros(img.shape[:2], bool); hair_px[y0+ys0:y0+ys0+sub.shape[0], x0+xs0:x0+xs0+sub.shape[1]] = np.isin(hh[0][ys0:ys0+sub.shape[0], xs0:xs0+sub.shape[1]], (2, 5)); hair_px = (hair_px | (ndi.binary_dilation(hair_px, np.ones((3, 3)), iterations=S) & (img[..., :3].astype(int).sum(2) < 200))) & hm; img = collar_pockets(img, npx, hair_px)
    # one connected figure: specks that touch nothing go
    al = img[..., 3] > 0; lab, n = ndi.label(al, structure=np.ones((3, 3)))
    if n > 1:
        sz = ndi.sum(al, lab, range(1, n+1)); big = 1+int(np.argmax(sz))
        for j in range(1, n+1):
            if j != big and sz[j-1] < 40: img[lab == j] = 0
    # dead pixels: enclosed empty spots of up to 4 px take a neighbour's colour (gaps between arm and body are far bigger)
    al = img[..., 3] > 0; hl, hn = ndi.label(ndi.binary_fill_holes(al) & ~al)
    for j in range(1, hn+1):
        ys, xs = np.nonzero(hl == j)
        if len(ys) > 4: continue
        for y, x in zip(ys, xs):
            for dy, dx in ((0, -1), (0, 1), (-1, 0), (1, 0)):
                if img[y+dy, x+dx, 3] > 0 and hl[y+dy, x+dx] == 0: img[y, x] = img[y+dy, x+dx]; break
    return img
