"""r37 split heads: bald FACE sheets + HAIR-only sheets (both on key guide 3) -> any hair on any face."""
import numpy as np, os
from scipy import ndimage as ndi
from PIL import Image
import heads, key_fit, symeyes, lattice
D = 'codex38/'
_G = None
def guide_mask():
    """rows x cols of the yellow head shape per view (where a head can be)"""
    global _G
    if _G is None:
        img = np.array(Image.open('/home/user/Marinara-Engine-kolacheee/art-drop/figures/r37-keyguide/head-guide-key3.png').convert('RGB')).astype(int)
        _G = {}
        for i, v in enumerate(heads.VIEWS):
            c = img[heads.Y0:heads.Y0+heads.WHK*heads.K, heads.X0+i*heads.WW*heads.K:heads.X0+(i+1)*heads.WW*heads.K]
            c = c.reshape(heads.WHK, heads.K, heads.WW, heads.K, 3).mean((1, 3))
            r, g, b = c[..., 0], c[..., 1], c[..., 2]
            _G[v] = (r > 150) & (g > 130) & (b < 110)
    return _G
WRINKLE = ('fh', 'fg')   # faces whose wrinkles were drawn in the lip colour
def face(n):
    h = heads.load_head_key(D+n+'.png', key=heads.is_key_strict)
    c, t = h['back']; t = np.where(c == 12, 1, t); c = np.where(c == 12, 1, c); h['back'] = (c, t)     # bald back: reddish shadow is skin, not lips
    h = key_fit.trim(h, cut=False, neck=True)
    for v in ('front', 'side'):     # the tool's skin shadow is close to the lip colour: only what sits at the mouth is lip
        cls, tone = h[v][:2]; cls = cls.copy(); tone = tone.copy(); lab, k = ndi.label(cls == 12)
        for j in range(1, k+1):
            c = lab == j; cy, cx = np.array(np.nonzero(c)).mean(1)-(heads.AY, heads.AX)
            if not (cy >= -9 and (abs(cx) <= 6 if v == 'front' else cx >= 6)): cls[c] = 1; tone[c] = 1
        h[v] = (cls, tone)
        if n in WRINKLE:    # BRIEF15 #7: the red marks round the mouth and on one cheek read as blood or scratches
            cls, tone = cls.copy(), tone.copy(); lab, k = ndi.label(cls == 12)
            if k > 1:       # the mouth is the biggest lip-coloured patch; the rest are wrinkle lines in the skin's shadow tone
                big = int(np.argmax(ndi.sum(cls == 12, lab, range(1, k+1))))+1
                for j in range(1, k+1):
                    c = lab == j
                    if j != big: cls[c] = 1; tone[c] = 0 if c.sum() >= heads.S*heads.S else 1
            # most of the marks are drawn in the skin's darkest tone, which reads maroon: inside the face (clear of its
            # outline, eyes and mouth edge), from under the eyes to the chin, they take the next shadow tone
            inner = ndi.binary_erosion(np.isin(cls, (1, 12)), np.ones((3, 3)), iterations=heads.S)
            band = np.zeros(cls.shape, bool); band[heads.AY-10:heads.AY+2] = True
            tone[inner & band & (cls == 1) & (tone == 0)] = 1
            h[v] = (cls, tone)
    rep = []; c, t, ok = symeyes.sym(*h['front'], rep); h['front'] = (c, t); h['_eyes'] = (ok, rep)
    h['front'] = neck_front(*h['front'][:2]) + tuple(h['front'][2:])
    return h
def neck_front(cls, tone):
    """pins r41/r42 ('why do these neck problems keep being an issue'): every face sheet was drawn on the same head guide,
    whose neck (from 4 art px under the pivot down) is one straight column. Between the jaw and that column each drawing
    made up its own join: a dark line straight across the neck (fa, fb, fg, fh), or a pinched waist narrower than the neck
    below it (fe, fc). Under every outfit that join showed as a choker line, a notch or a step at the neck's edge, and each
    later fix only patched one of them. Here the join is redrawn once, the same for every face: the neck column runs
    straight up until it meets the jaw, skin in jaw shadow, outlined on both sides."""
    S = heads.S; AX, AY = heads.AX, heads.AY; g = AY+4*S
    cls = cls.copy(); tone = tone.copy()
    if cls[g, AX] != 1: return cls, tone
    sl = AX
    while sl-1 >= 0 and cls[g, sl-1] == 1: sl -= 1
    sr = AX
    while sr+1 < cls.shape[1] and cls[g, sr+1] == 1: sr += 1
    for x in range(sl, sr+1):
        face = False
        for y in range(AY, g):
            if cls[y, x] in (1, 12): face = True
            elif face and cls[y, x] in (0, 9): cls[y, x] = 1; tone[y, x] = 1
    for x in list(range(sl-S, sl))+list(range(sr+1, sr+S+1)):
        if cls[g, x] != 9: continue
        for y in range(AY, g):
            if cls[y, x] == 0: cls[y, x] = 9; tone[y, x] = 0
    return cls, tone
PARTS = ('hq', 'bg')      # layers drawn in separate pieces (gnome tuft: bald crown between two puffs; dwarf beard braids)
def hair(n, src=None):
    """hair-only sheet: keep hair, accessory and the dark outline that touches them; anything else the tool added goes"""
    h = heads.load_head_key(src or D+n+'.png', parts=n in PARTS); out = {}
    for v, (cls, tone) in h.items():
        cls = cls.copy(); hm = np.isin(cls, (2, 5))
        near = ndi.binary_dilation(hm, np.ones((3, 3)), iterations=2)
        lab, k = ndi.label((cls == 9) & near | hm, structure=np.ones((3, 3)))
        keep = np.zeros(cls.shape, bool)
        for j in range(1, k+1):
            c = lab == j
            if (hm & c).any(): keep |= c
        c2 = np.where(keep, cls, 0)
        lab5, k5 = ndi.label(c2 == 5, structure=np.ones((3, 3)))      # lone accessory specks in the hair (QC r39: one
        for j in range(1, k5+1):                                       # teal/red pixel in the elf braids' parting)
            if (lab5 == j).sum() <= 2*heads.S: c2[lab5 == j] = 2
        for pv, y0, y1, ys, x0, x1 in HAIR_PATCH.get(n, ()):
            if pv == v: c2, tone = c2.copy(), tone.copy(); c2[y0:y1+1, x0:x1+1] = c2[ys, x0:x1+1]; tone[y0:y1+1, x0:x1+1] = tone[ys, x0:x1+1]
        dx = HAIR_DX.get(n, {}).get(v, 0)
        if dx: c2, tone = np.roll(c2, dx, 1), np.roll(tone, dx, 1)
        out[v] = (c2, tone, int(((cls > 0) & ~keep).sum()))
    return out
# pin r41: the elf braids (hn) leave the ear free; in front view that shows as a bite out of the hair beside each cheek,
# between the temple braid (ends row 69) and the long outer strands (start row 80). The outer strand is carried up through
# it: (view, first row, last row, source row, first col, last col), the source row's columns copied into the gap rows.
HAIR_PATCH = {'hn': [('front', 69, 81, 84, 24, 29), ('front', 69, 81, 84, 65, 71)]}
# px, per hair and view (pins r41): drawn 1 art px left of the face's centre in front view (hh: the puffs; n3: its fringe)
HAIR_DX = {'hh': {'front': 2}, 'n3': {'front': 2}}
EARS, TUSKS, HORNS = ('ea', 'eb', 'ec', 'ed'), ('ta', 'tb'), ('ra', 'rb', 'rc', 'rd', 're')
RE_UP = 6
def ornament(n, src=None):
    """race ornament sheet (r39, codex9): ears in skin tones, tusks and horns in the blue family -> class 13 (own ramp).
    Pieces come in pairs, so every piece is kept; dark outline only where it touches the ornament."""
    h = heads.load_head_key(src or 'codex39/'+n+'.png', parts=True); out = {}
    # horns / tusks: blue family, but its pale highlights classify as grey hair or white and a lavender sheet (tb) as
    # grey too; the sheet holds nothing else but the dummy, whose redrawn outline comes back as skin/lip/dark -> excluded
    want = (1,) if n in EARS else (2, 5, 10)
    G = guide_mask()
    for v, (cls, tone) in h.items():
        if n in EARS:     # the inner ear is painted reddish: it is skin in deep shadow. Seen from behind there is no
            # inner ear (the tool drew it anyway): the back of the ear is plain skin, a tone darker than the lit side
            if v == 'back': tone = np.where(cls == 12, 1, np.where(cls == 1, np.clip(tone, 1, 2), tone))
            else: tone = np.where(cls == 12, 0, tone)
            cls = np.where(cls == 12, 1, cls)
        om = np.isin(cls, want)
        if n in EARS:    # an ear grows out from the side of the skull: nothing deep inside the head shape (the tool
            # redraws the dummy's outline there, which read as a thin red band across the hair), only real pieces
            inner = ndi.binary_erosion(G[v], np.ones((3, 3)), iterations=3*heads.S)
            om &= ~inner
            om &= ndi.binary_dilation(ndi.binary_opening(om, np.ones((heads.S+1, heads.S+1))), np.ones((3, 3)), iterations=heads.S)   # thin redrawn outline strokes are not ears
            lab, k = ndi.label(om); sz = ndi.sum(om, lab, range(1, k+1))
            om = np.isin(lab, [j+1 for j in range(k) if sz[j] >= 8*heads.S])
            cls = np.where(np.isin(cls, (12,)) & ndi.binary_dilation(om, np.ones((3, 3)), iterations=heads.S), 1, cls)
            om |= (cls == 1) & ndi.binary_dilation(om, np.ones((3, 3)), iterations=heads.S) & ~inner
        near = ndi.binary_dilation(om, np.ones((3, 3)), iterations=2)
        lab, k = ndi.label(om | ((cls == 9) & near), structure=np.ones((3, 3)))
        keep = np.zeros(cls.shape, bool)
        for j in range(1, k+1):
            c = lab == j
            if (om & c).sum() >= 2: keep |= c
        c2 = np.where(keep, cls, 0)
        if n in EARS: c2 = np.where(c2 == 12, 1, c2)                       # reddish ear shadow is skin
        else:
            tone = np.where(c2 == 10, 3, tone); c2 = np.where(np.isin(c2, (2, 5, 10)), 13, c2)
        if n in HORNS:   # where a horn met the dummy's skull the tool left it open (no outline): close it all round
            ring = ndi.binary_dilation(c2 == 13, np.ones((3, 3))) & (c2 == 0)
            c2 = np.where(ring, 9, c2); tone = np.where(ring, 0, tone)
        if n == 're':    # antlers grow from the crown, not from just above the hairline
            c2 = np.roll(c2, -RE_UP, 0); tone = np.roll(tone, -RE_UP, 0)
        if n in TUSKS:   # the faces' mouths sit one guide block below the mouth bar (the tool draws them there on every
            c2 = np.roll(c2, 2, 0); tone = np.roll(tone, 2, 0)   # face), so the tusks move down with them
        out[v] = (c2, tone, int(((cls > 0) & ~keep).sum()))
    return out
def hair_of(headdict, n=None):
    """hair layer taken out of a complete drawn head (round 5), by class; n: its name, for HAIR_DX"""
    out = {}
    for v in heads.VIEWS:
        cls, tone = headdict[v][:2]; hm = np.isin(cls, (2, 5))
        if v != 'back':     # brows are hair-grey too: only hair connected to the top/outside of the head counts
            lab, k = ndi.label(hm | ((cls == 9) & ndi.binary_dilation(hm, np.ones((3, 3)))), structure=np.ones((3, 3)))
            sz = ndi.sum(hm, lab, range(1, k+1)); big = np.isin(lab, [j+1 for j in range(k) if sz[j] >= 40])
        else: big = hm | (cls == 9)
        keep = big & (hm | (cls == 9))
        c2, t2 = np.where(keep, cls, 0), tone
        dx = HAIR_DX.get(n, {}).get(v, 0)
        if dx: c2, t2 = np.roll(c2, dx, 1), np.roll(t2, dx, 1)
        out[v] = (c2, t2, 0)
    return out
FOREHEAD = ('rc',)
def no_ear(fc, ft):
    """profile: the face's own (human) ear is painted over with the skin around it when a race ear is worn"""
    S = heads.S; AX, AY = heads.AX, heads.AY
    z = np.zeros(fc.shape, bool); z[AY-16:AY-1, AX-14:AX+3] = True
    z &= ndi.binary_erosion(fc > 0, np.ones((3, 3)), iterations=S)          # keep the head's silhouette outline
    z &= np.isin(fc, (1, 9, 12))
    src = (fc == 1) & ~ndi.binary_dilation(z, np.ones((3, 3)), iterations=S)
    if not src.any(): return fc, ft
    _, (iy, ix) = ndi.distance_transform_edt(~src, return_indices=True)
    return np.where(z, 1, fc), np.where(z, ft[iy, ix], ft)
def fit_tusks(n, o, f):
    """tusks sit at the corners of THIS face's mouth: lower tusks (ta) flank the mouth and rise from below the mouth
    line to the upper lip, fangs (tb) hang from the mouth line just inside its corners. Each piece gets a fresh closed
    outline (the drawn one was open where it met the dummy's face)."""
    out = {}; AX = heads.AX
    for v in heads.VIEWS:
        oc, ot = o[v][:2]
        if v == 'back': out[v] = (np.zeros_like(oc), np.zeros_like(ot), 0); continue
        lip = f[v][0] == 12; cnt = lip[:, AX-14:AX+30].sum(1)
        if cnt.max() == 0: out[v] = o[v]; continue
        m = int(np.argmax(cnt)); xs = np.nonzero(lip[m-1:m+2].any(0))[0]
        fill = oc == 13; nc = np.zeros_like(oc); nt = np.zeros_like(ot)
        lab, k = ndi.label(ndi.binary_closing(fill, np.ones((2, 2))) & fill | fill, structure=np.ones((3, 3)))
        pieces = [lab == j for j in range(1, k+1) if (lab == j).sum() >= 3]
        if v == 'side': pieces = pieces[-1:]          # one tusk shows in profile (the near one)
        for pc in pieces:
            ys, px = np.nonzero(pc)
            R = np.arange(pc.shape[0])[:, None]; C = np.arange(pc.shape[1])[None, :]
            if n == 'tb':      # fang: 2 px wide, 3 rows, tapering to 1 px at the tip on the inner side
                left_ = px.mean() < AX if v == 'front' else True
                c0 = px.max()-1 if left_ else px.min()
                pc = pc & (R < ys.min()+3) & (C >= c0) & (C <= c0+1)
                tip = R == ys.min()+2
                pc &= ~(tip & (C == (c0 if left_ else c0+1)))
                ys, px = np.nonzero(pc)
            elif v == 'side':  # profile tusk: the front 4 columns and top 5 rows (the full drawing read as a cheek blob)
                pc = pc & (C >= px.max()-3) & (R < ys.min()+5); ys, px = np.nonzero(pc)
            w = px.max()-px.min()+1
            if v == 'front': left = px.mean() < AX
            else: left = True                            # profile faces right: the corner is the back end of the lips
            if n == 'ta': x0 = (xs.min() - w) if left else (xs.max() + 1)
            else: x0 = xs.min() if left else (xs.max() - w + 1)
            sx = int(x0 - px.min())
            sy = (m+2 - ys.max()) if n == 'ta' else (m - ys.min())
            sh = np.roll(np.roll(pc, sy, 0), sx, 1)
            nc = np.where(sh, 13, nc); nt = np.where(sh, np.roll(np.roll(ot, sy, 0), sx, 1), nt)
        ring = ndi.binary_dilation(nc == 13, np.ones((3, 3))) & (nc == 0)
        if n == 'tb':      # fangs hang from the mouth line: no outline across their root
            top = np.zeros_like(ring)
            for x in range(ring.shape[1]):
                c = np.nonzero(nc[:, x] == 13)[0]
                if len(c): top[:c.min(), x] = True
            ring &= ~top
        nc = np.where(ring, 9, nc); nt = np.where(ring, 0, nt)
        out[v] = (nc, nt, 0)
    return out
def combine(f, h, b=None, orns=()):
    """face under, beard over the face, hair over both; holes between a narrower face and the hair are closed with
    deep hair shadow. The beard's pixels are remembered (out['_beard']) so the figure keeps them in front of the body."""
    G = guide_mask(); out = {'_behind': True, '_neck': True}; gaps = {}; beard = {}
    for v in heads.VIEWS:
        fc, ft = f[v][:2]; hc, ht = h[v][:2]
        if v == 'side' and any(n in EARS for n, _ in orns): fc, ft = no_ear(fc, ft)
        if b is not None:
            bc, bt = b[v][:2]; fc = np.where(bc > 0, bc, fc); ft = np.where(bc > 0, bt, ft)
            beard[v] = (bc > 0) & (hc == 0)
        cls = np.where(hc > 0, hc, fc); tone = np.where(hc > 0, ht, ft)
        if v == 'back':      # back of a bald head under hair: fine; nothing of the face shows through the hair anyway
            pass
        empty = (cls == 0) & G[v]
        hm = np.isin(hc, (2, 5, 9))
        fill = empty & ndi.binary_dilation(hm, np.ones((3, 3)), iterations=3)
        # also enclosed holes anywhere
        op = (cls > 0) | fill; holes = ndi.binary_fill_holes(op) & ~op
        lab, k = ndi.label(holes)
        for j in range(1, k+1):
            c = lab == j
            if c.sum() <= 30: fill |= c
        cls = np.where(fill, 2, cls); tone = np.where(fill, 0, tone)
        # see-through slits between the face edge and hair beside it (hair drawn round a slightly wider head): hair in shadow
        if v != 'back':
            hrows = np.nonzero(np.isin(hc, (2, 5)).any(1))[0]
            for y in range(heads.AY-38, max(heads.AY+2, (hrows.max()+1) if len(hrows) else 0)):
                occ = cls[y] > 0; xs = np.nonzero(occ)[0]
                if len(xs) < 2: continue
                x = xs.min()
                while x < xs.max():
                    if occ[x]: x += 1; continue
                    x1 = x
                    while not occ[x1]: x1 += 1
                    # under the jaw a curtain of hair hangs beside the neck: the gap between them is hair behind the neck
                    lim = 5 if y < heads.AY else 12
                    if x1-x <= lim and (cls[y, x-1] in (2, 5, 9) or cls[y, x1] in (2, 5, 9)) and (y < heads.AY or (np.isin(hc[y, :x], (2, 5)).any() and np.isin(hc[y, x1:], (2, 5)).any())):
                        cls[y, x:x1] = 2; tone[y, x:x1] = 0; fill[y, x:x1] = True
                    x = x1
        # specks of skin showing through small holes in the hair become hair
        hm2 = np.isin(cls, (2, 5, 9)); lab, k = ndi.label((cls > 0) & ~hm2)
        for j in range(1, k+1):
            c = lab == j
            if c.sum() <= 6 and hm2[ndi.binary_dilation(c, np.ones((3, 3))) & ~c].all(): cls[c] = 2; tone[c] = 0
        out[v] = (cls, tone); gaps[v] = int(fill.sum())
    out['_gaps'] = gaps
    if b is not None: out['_beard'] = beard
    # race ornaments: tusks over face and beard but under hair; ears under the hair too (a strand of hair over the ear
    # reads as the ear poking out of it; an ear drawn over the hair cut the strand in two); horns over the hair
    for n, o in orns:
        if n in TUSKS: o = fit_tusks(n, o, f)
        for v in heads.VIEWS:
            if n in FOREHEAD and v == 'back': continue      # small horns on the forehead: hidden by the skull from behind
            oc, ot = o[v][:2]; cls, tone = out[v]
            if n in TUSKS: m = (oc > 0) & ~np.isin(h[v][0], (2, 5))
            elif n in EARS and v != 'side': m = (oc > 0) & (h[v][0] == 0)   # in profile the ear sits mid-head: over the hair
            else: m = oc > 0
            out[v] = (np.where(m, oc, cls), np.where(m, ot, tone))
            if n in TUSKS and b is not None: beard[v] = beard[v] & ~m
    return out
