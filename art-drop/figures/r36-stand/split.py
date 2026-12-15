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
    rep = []; c, t, ok = symeyes.sym(*h['front'], rep); h['front'] = (c, t); h['_eyes'] = (ok, rep)
    return h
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
        out[v] = (c2, tone, int(((cls > 0) & ~keep).sum()))
    return out
EARS, TUSKS, HORNS = ('ea', 'eb', 'ec', 'ed'), ('ta', 'tb'), ('ra', 'rb', 'rc', 'rd', 're')
NUBS = ('rc',)     # forehead nubs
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
        if n in EARS:     # the inner ear is painted reddish: it is skin in deep shadow
            tone = np.where(cls == 12, 0, tone); cls = np.where(cls == 12, 1, cls)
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
        if n in NUBS and v == 'back':    # small horns on the forehead: the skull hides them from behind
            c2 = np.zeros_like(c2)
        if n == 're':    # antlers grow from the crown, not from just above the hairline
            c2 = np.roll(c2, -RE_UP, 0); tone = np.roll(tone, -RE_UP, 0)
        if n in TUSKS:   # the faces' mouths sit one guide block below the mouth bar (the tool draws them there on every
            c2 = np.roll(c2, 2, 0); tone = np.roll(tone, 2, 0)   # face), so the tusks move down with them
        out[v] = (c2, tone, int(((cls > 0) & ~keep).sum()))
    return out
def hair_of(headdict):
    """hair layer taken out of a complete drawn head (round 5), by class"""
    out = {}
    for v in heads.VIEWS:
        cls, tone = headdict[v][:2]; hm = np.isin(cls, (2, 5))
        if v != 'back':     # brows are hair-grey too: only hair connected to the top/outside of the head counts
            lab, k = ndi.label(hm | ((cls == 9) & ndi.binary_dilation(hm, np.ones((3, 3)))), structure=np.ones((3, 3)))
            sz = ndi.sum(hm, lab, range(1, k+1)); big = np.isin(lab, [j+1 for j in range(k) if sz[j] >= 40])
        else: big = hm | (cls == 9)
        keep = big & (hm | (cls == 9))
        out[v] = (np.where(keep, cls, 0), tone, 0)
    return out
TUSK_REF = (83, 43, 52)    # mouth the tusk sheets fit (top row, left and right corner, front view; face fa)
def mouth(f):
    """top row and corners of a face's mouth (largest lip-coloured piece just above the jaw, front view)"""
    c = f['front'][0]; win = np.zeros(c.shape, bool); win[heads.AY-10:heads.AY, heads.AX-8:heads.AX+9] = True
    lab, k = ndi.label((c == 12) & win)
    if not k: return None
    ys, xs = np.nonzero(lab == 1+int(np.argmax(ndi.sum(c > 0, lab, range(1, k+1)))))
    return ys.min(), xs.min(), xs.max()
def fit_tusks(o, f):
    """tusks / fangs sit at the corners of each face's own mouth (QC r39: on narrower or lower mouths they stood off
    the mouth and ran into the cheek outline): each half moves with its corner, all of it with the mouth's top row"""
    m = mouth(f)
    if m is None: return o
    dy = m[0]-TUSK_REF[0]; dl = m[1]-TUSK_REF[1]; dr = m[2]-TUSK_REF[2]; out = dict(o)
    for v in heads.VIEWS:
        oc, ot = o[v][:2]; oc = np.roll(oc, dy, 0); ot = np.roll(ot, dy, 0)
        if v == 'front':
            L = np.zeros(oc.shape, bool); L[:, :heads.AX] = True
            oc = np.where(L, np.roll(oc, dl, 1), np.roll(oc, dr, 1)); ot = np.where(L, np.roll(ot, dl, 1), np.roll(ot, dr, 1))
        out[v] = (oc, ot) + tuple(o[v][2:])
    return out
def combine(f, h, b=None, orns=()):
    """face under, beard over the face, hair over both; holes between a narrower face and the hair are closed with
    deep hair shadow. The beard's pixels are remembered (out['_beard']) so the figure keeps them in front of the body."""
    G = guide_mask(); out = {'_behind': True, '_neck': True}; gaps = {}; beard = {}
    for v in heads.VIEWS:
        fc, ft = f[v][:2]; hc, ht = h[v][:2]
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
                    lim = 5 if y <= heads.AY+2 else 12
                    if x1-x <= lim and (cls[y, x-1] in (2, 5, 9) or cls[y, x1] in (2, 5, 9)) and (y <= heads.AY+2 or (np.isin(hc[y, :x], (2, 5)).any() and np.isin(hc[y, x1:], (2, 5)).any())):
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
        if n in EARS:    # every face sheet draws a human ear in profile (light rim + dark fold behind the cheek); under
            # a race ear it read as a second ear: smooth it into the cheek (inside the skull, away from its outline)
            cls, tone = out['side']; cls = cls.copy(); tone = tone.copy()
            box = np.zeros(cls.shape, bool); box[heads.AY-20:heads.AY-1, heads.AX-18:heads.AX] = True
            edge = ndi.binary_dilation(np.isin(cls, (0, 9)), np.ones((3, 3)), iterations=2)
            sk = box & np.isin(cls, (1, 12)) & ~edge & ~np.isin(h['side'][0], (2, 5, 9))
            ring = np.zeros(cls.shape, bool); ring[heads.AY-14:heads.AY-3, heads.AX:heads.AX+7] = True
            ct = tone[ring & (cls == 1)]
            if sk.any() and len(ct):
                cls[sk] = 1; tone[sk] = np.bincount(ct.astype(int)).argmax()
            out['side'] = (cls, tone)
        if n in TUSKS: o = fit_tusks(o, f)
        for v in heads.VIEWS:
            oc, ot = o[v][:2]; cls, tone = out[v]
            if n in TUSKS: m = (oc > 0) & ~np.isin(h[v][0], (2, 5))
            elif n in EARS and v != 'side': m = (oc > 0) & (h[v][0] == 0)   # in profile the ear sits mid-head: over the hair
            else: m = oc > 0
            out[v] = (np.where(m, oc, cls), np.where(m, ot, tone))
            if n in TUSKS and b is not None: beard[v] = beard[v] & ~m
    return out
