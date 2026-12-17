import numpy as np, os
from PIL import Image
import heads, bodies
from sheet import pal, up, onbg
from render import ramp
H = {n: heads.load_head(f'codex/{n}.png', 'out/head-guide-shirt.png' if n == 'kh3' else 'out/head-guide.png')[0] for n in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'kh1', 'kh2', 'kh3') if os.path.exists(f'codex/{n}.png')}
def tidy(h):
    """Leftover mannequin shoulders (skin far from the neck, below the chin) go; face lines drawn reddish
    (wrinkles) are skin shadow, not lips."""
    for d, (cls, tone) in h.items():
        yy, xx = np.mgrid[:cls.shape[0], :cls.shape[1]]
        if d == 'back': m = cls == 12; cls[m] = 1; tone[m] = 1
        if d == 'side':      # neck under the ear: flat skin, the guide's neck seam showed through as dark stripes
            m = (cls == 1) & (yy >= heads.AY-1) & (xx < heads.AX+2*heads.S) & (tone < 2); tone[m] = 2
            m = (cls == 9) & (yy >= heads.AY) & (xx < heads.AX+2*heads.S)
            sk = np.zeros(cls.shape, bool)
            sk = (np.roll(cls, 1, 0) == 1) & (np.roll(cls, -1, 0) == 1)
            cls[m & sk] = 1; tone[m & sk] = 2
        if d == 'side':      # only the mouth is lip: reddish lines elsewhere (neck seam of the guide) become plain skin
            from scipy import ndimage as ndi
            lab, n = ndi.label(cls == 12, structure=np.ones((3, 3)))
            if n > 1:
                best = max(range(1, n+1), key=lambda j: xx[lab == j].max())
                m = (cls == 12) & (lab != best); cls[m] = 1; tone[m] = 2
        if d == 'front':
            m = (cls == 12) & (np.abs(xx-heads.AX) > 3*heads.S); cls[m] = 1; tone[m] = 1
    return h
for _h in H.values(): tidy(_h)
B = {}
for o in ('o1', 'o2', 'o3', 'o4'):
    for s in ('stand', 'idle', 'walk-side', 'walk-front', 'walk-back'):
        p = f'codex34/{o}-{s}.png' if s != 'stand' else f'codex36/{o}-stand.png'; p2 = p.replace('walk-', 'walk2-')
        if os.path.exists(p2): p = p2
        if os.path.exists(p): B[(o, s)], dr = bodies.load_sheet(p, s); print(o, s, 'drift', dr)
for o in ('o5', 'o6', 'o7', 'o8', 'o9', 'o10'):     # r38 outfits: stand + walk2 sheets drawn straight from the stand sheet
    for s in ('stand', 'walk-side', 'walk-front', 'walk-back'):
        p = f'codex38o/{o}-{s.replace("walk-", "walk2-")}.png'
        if os.path.exists(p): B[(o, s)], dr = bodies.load_sheet(p, s); print(o, s, 'drift', dr)
for o in ('k1', 'k2'):
    for s in ('stand', 'idle', 'walk-side', 'walk-front', 'walk-back'):
        p = f'codex35/{o}-{s}.png' if s != 'stand' else f'codex36/{o}-stand.png'
        if os.path.exists(p): B[(o, s)], dr = bodies.load_sheet(p, 'kid-'+s); print(o, s, 'drift', dr)
import guide_body_types as _gbt   # noqa: names only (no bpy)
for f in sorted(os.listdir('codex39b')) if os.path.exists('codex39b') else []:     # r39 body types: <bt>-<id>-<sheet>.png
    if not f.endswith('.png'): continue
    bt, oid, sh = f[:-4].split('-', 2)
    if bt not in _gbt.TYPES: continue
    s = sh.replace('walk2-', 'walk-')
    if s not in ('stand', 'walk-side', 'walk-front', 'walk-back'): continue
    B[(f'{bt}-{oid}', s)], dr = bodies.load_sheet('codex39b/'+f, f'{bt}-{s}'); print(bt, oid, s, 'drift', dr)
for f in sorted(os.listdir('codex40')) if os.path.exists('codex40') else []:        # r40 mobility outfits: cane-<id>-*, seat-<id>-*
    if not f.endswith('.png') or f.count('-') < 2 or f.split('-')[0] not in ('cane', 'seat'): continue
    pose, oid, sh = f[:-4].split('-', 2)
    if oid in ('walk2', 'push', 'stand'): continue          # prop-only sheets (cane-walk2-side.png ...): r34.prop()
    s = sh.replace('walk2-', 'walk-').replace('push-', 'walk-')
    B[(f'{pose}-{oid}', s)], dr = bodies.load_sheet('codex40/'+f, f'{pose}-{sh.replace("walk2-", "walk-")}', strip_prop=(pose == 'cane')); print(pose, oid, s, 'drift', dr)
PROPS = {}
# colourways of the mobility aids (pin r39): wood/leather (6), metal (7), seat cloth (3) and its second (4); every other
# material of a prop keeps the wearer's palette
PROP_WAYS = {
    'oak-brass':      ('#8a5a34', '#d9a93f', '#7a2f2f', '#4a3a30'),
    'walnut-steel':   ('#4e3426', '#aab0b8', '#2f4a6a', '#2e3440'),
    'birch-iron':     ('#c9a46e', '#5c6068', '#3f6a4a', '#3a3a3a'),
    'ebony-silver':   ('#2e2a30', '#d6d8de', '#5a2f5a', '#2a2630'),
    'cherry-copper':  ('#7a3a2a', '#c07a4a', '#8a6a3a', '#4a3020'),
    'blue-brass':     ('#3f5f8a', '#d9a93f', '#c9b48a', '#2f3a4a'),
}
def prop_way(kind, way):
    """the prop layers of one kind in a colourway (shallow copies: the masks are shared)"""
    wood, met, c1, c2 = PROP_WAYS[way]; pp = {6: ramp(wood), 7: ramp(met), 3: ramp(c1), 4: ramp(c2)}
    out = {s: [dict(c, pal=pp) for c in cells] for s, cells in prop(kind).items()}; out['_kind'] = kind; return out
def prop(kind, pose=None):
    """r40 mobility prop layers for every sheet: {sheet: [cell dicts]}; pose = guide family the props were drawn on"""
    if kind in PROPS: return PROPS[kind]
    out = {}
    names = {'cane': ('cane-stand', 'cane-walk2-side', 'cane-walk2-front', 'cane-walk2-back'),
             'chair': ('chair-stand', 'chair-push-side', 'chair-push-front', 'chair-push-back'),
             'peg': ('peg-stand', 'peg-walk2-side', 'peg-walk2-front', 'peg-walk2-back'),
             'arm': ('arm-stand', 'arm-walk2-side', 'arm-walk2-front', 'arm-walk2-back')}[kind]
    for n in names:
        p = f'codex40/{n}.png'
        if not os.path.exists(p): continue
        g = n.replace('walk2-', 'walk-'); s = g.split('-', 1)[1].replace('push-', 'walk-')
        out[s], dr = bodies.load_prop(p, g, kind); print('prop', n, 'drift', dr, [c['n'] for c in out[s]])
    PROPS[kind] = out; return out
# QC17 (gnome-g1 walk side): after the side-view hand redraw the stand sheet shows a little less of the belt tools, the
# walk sheet's metal share crossed the drift threshold and the wrench and sock stripes were repainted vest red / brown
HARMONISE_KEEP = {'gnome-g1': (7,)}
for _o in sorted({o for o, _ in B}):      # one outfit's walk sheets keep the stand sheet's colour families
    bodies.harmonise({s: B[(o, s)] for o, s in B if o == _o}, keep=HARMONISE_KEEP.get(_o, ()))
# pin r41 (slim-o5 side): the drawn white collar band sat below the jaw and stuck out in front of the throat as a white
# sliver; on these outfits the band right under the head takes the main cloth (like the standard o5, where it is hidden)
COLLAR_TO_MAIN = ('slim-o5', 'o5')   # o5: sweep r44, white specks where the neck meets the shoulders in every frame
def _collar_to_main():
    for (o, s), cells in B.items():
        if o not in COLLAR_TO_MAIN: continue
        mn = meta_name(o, s)
        if mn not in bodies.META: continue
        for i, c in enumerate(cells):
            px, py = bodies.META[mn][i][:2]; y = py-bodies.YTOP; x = px-24*bodies.S
            sl = (slice(max(0, y), y+10*bodies.S), slice(max(0, x-7*bodies.S), x+7*bodies.S))
            z = c[0][sl]; t = c[1][sl]; w = z == 8
            z[w] = 3; t[w] = 1      # a dark robe edge, not a light stripe (QC r41: the light tone read as a pale band)
def meta_name(o, s):
    """guide sheet name of outfit o for sheet s: kids, body types and mobility poses have their own guides"""
    if o[0] == 'k' and o[1:].isdigit(): return 'kid-'+s
    if '-' in o: return o.split('-')[0]+'-'+s
    return s
_collar_to_main()
# sweep r44 (o5 front walk, frames 1 and 3): the image tool drew a white collar and a stub of robe up the neck in these
# two frames only (the stand and frames 0 and 2 run bare skin down to the shoulder line), read as a grey blob at the
# throat that blinks on and off. Up to the shoulder line and within 4-6 art px of the neck's middle that is neck skin.
NECK_SKIN = {('o5', 'walk-front'): (1, 3)}
def _neck_skin():
    S_ = bodies.S
    for (o, s), frames in NECK_SKIN.items():
        cells = B.get((o, s)); mn = meta_name(o, s)
        if cells is None or mn not in bodies.META: continue
        for i in frames:
            c = cells[i]; px, py = bodies.META[mn][i][:2]; y = py-bodies.YTOP; x = px-24*S_
            for r in range(y, y+5*S_):
                z8 = c[0][r, x-6*S_:x+6*S_]; t8 = c[1][r, x-6*S_:x+6*S_]; w = z8 == 8; z8[w] = 1; t8[w] = 1
                z = c[0][r, x-4*S_:x+5*S_]; t = c[1][r, x-4*S_:x+5*S_]
                w = z == 3; z[w] = 1; t[w] = 1
                nz = np.nonzero(z)[0]
                if len(nz): g = z[nz[0]:nz[-1]+1] == 0; z[nz[0]:nz[-1]+1][g] = 1; t[nz[0]:nz[-1]+1][g] = 1
_neck_skin()
# sweep r44 (muscular-o8 stand back): the neckerchief's knot tail was drawn as a thin tan diagonal rising beside the
# neck (classed as skin), read as a stray dark line; the other o8 backs end the knot at the collar. Box in art px from
# the neck pivot (x0, x1, y0, y1); bare skin and its outline in it go.
STRAY = {('muscular-o8', 'stand', 2): (5, 12, -4, 3),
         # o1 back walk frames 1 and 3: the satchel strap's top end poked up above the cape beside the neck
         ('o1', 'walk-back', 1): (4, 8, 2, 5), ('o1', 'walk-back', 3): (4, 8, 2, 5)}
def _stray():
    S_ = bodies.S
    for (o, s, i), (a, b, u, v) in STRAY.items():
        cells = B.get((o, s)); mn = meta_name(o, s)
        if cells is None or mn not in bodies.META: continue
        c = cells[i]; px, py = bodies.META[mn][i][:2]; y = py-bodies.YTOP; x = px-24*S_
        z = c[0][y+u*S_:y+v*S_, x+a*S_:x+b*S_]; z[np.isin(z, (1, 9))] = 0
_stray()
# BRIEF15 (o9 redraws): with the redrawn stand and front-walk sheets the o9 colour families shifted, and the side walk's shin
# highlight (a streak one art px wide in the stocking) came out in the accent's light tone: a yellow fleck on the orange.
# Thin light streaks inside the stockings take the stocking's shade
FLAT_STREAK = {('o9', 'walk-side'): 5}
def _flat_streak():
    from scipy import ndimage as ndi
    for (o, s), k in FLAT_STREAK.items():
        for c in B.get((o, s), []):
            lt = (c[0] == k) & (c[1] >= 2)
            if lt.any(): c[1][lt & ~ndi.binary_opening(lt, np.ones((2*bodies.S, 2*bodies.S)))] = 1
_flat_streak()
FLAT_STREAK.update({('heavy-o9', 'stand'): 5, ('heavy-o9', 'walk-side'): 5})   # QC16 #14: the same streak on heavy-o9's boot
_flat_streak()
# QC16 #21 / #13 (o7 standard body, gnome-g2 walk): trouser blue (class 4) leaked into the boots, along the soles and outer
# edges. In the boots (the body's lowest 12 art px, beside boot leather) it is leather, or outline where it meets the air
BOOT_LEAK = ('o7', 'short-o7', 'gnome-g2')
def _boot_leak():
    from scipy import ndimage as ndi
    for (o, s), cells in B.items():
        if o not in BOOT_LEAK: continue
        for c in cells:
            m, t = c[0], c[1]; ys = np.nonzero(m.any(1))[0]
            if not len(ys): continue
            low = np.zeros(m.shape, bool); low[ys.max()-12*bodies.S:] = True
            lk = low & (m == 4) & ndi.binary_dilation(m == 6, np.ones((3, 3)), iterations=bodies.S)
            air = lk & ndi.binary_dilation(m == 0, np.ones((3, 3)))
            m[air] = 9; t[air] = 0; m[lk & ~air] = 6; t[lk & ~air] = 1
_boot_leak()
# QC16 #3 (curvy-e2 walk, bare feet): the far foot's shading in frames 3 and 4 was read as the main cloth, so it came out
# dark maroon while frames 1-2 show skin. Small cloth patches in the feet, ringed by skin and outline, are skin in shadow
FOOT_SKIN = ('curvy-e2',)
def _foot_skin():
    from scipy import ndimage as ndi
    S_ = bodies.S
    for (o, s), cells in B.items():
        if o not in FOOT_SKIN: continue
        for c in cells:
            m, t = c[0], c[1]; ys = np.nonzero(m.any(1))[0]
            if not len(ys): continue
            low = np.zeros(m.shape, bool); low[ys.max()-24*S_:] = True
            lab, n = ndi.label(low & (m == 3), structure=np.ones((3, 3)))
            for j in range(1, n+1):
                cj = lab == j
                if cj.sum() > 8*S_*S_: continue
                v = m[ndi.binary_dilation(cj, np.ones((3, 3))) & ~cj]
                if (v == 1).any() and np.isin(v, (0, 1, 9)).mean() > .8: m[cj] = 1; t[cj] = 0
_foot_skin()
# QC16 #22 (slim-e1): flecks of the coat's light shading were read as skin, so pale pink squares sat on the shoulder tops
# and dotted the coat. A skin fleck of <= 3 art px with no other skin beside it takes the colour round it
SKIN_FLECK = ('slim-e1',)
def _skin_fleck():
    from scipy import ndimage as ndi
    S_ = bodies.S
    for (o, s), cells in B.items():
        if o not in SKIN_FLECK: continue
        for c in cells:
            m, t = c[0], c[1]; lab, n = ndi.label(m == 1, structure=np.ones((3, 3)))
            for j in range(1, n+1):
                cj = lab == j
                if cj.sum() > 3*S_*S_: continue
                ring = ndi.binary_dilation(cj, np.ones((3, 3))) & ~cj; v = m[ring]
                if (v == 0).any() or not (v != 9).any(): continue
                k = np.bincount(v[v != 9]).argmax(); m[cj] = k; t[cj] = int(np.median(t[ring & (m == k)]))
_skin_fleck()
# QC16 #22 again: the pale squares on slim-e1's shoulder tops are the coat's two top highlight tones, which come out
# pink on this maroon coat. Cap the coat at its first highlight
TONE_CAP = {'slim-e1': (3, 1)}   # QC17: kept after the shoulder redraw (without it the boots and side shoulder go speckled pink)
# QC16 #3: curvy-e2's far foot in walk frames 3-4 is drawn all in the darkest skin tone, which reads maroon.
# Feet drawn that dark take the next tone on their rim and the feet's usual tone inside
FOOT_LIFT = ('curvy-e2',)
# QC16 #30/#33: tall-o6 walk frame 2's coat was drawn a shade darker than frames 1, 3 and 4, so with the coat colour
# matched to the stand it came out nearly black. Coats drawn almost all in the dark tone take the light tone inside
COAT_LIFT = {('tall-o6', 'walk-side'): 3}
def _lifts():
    from scipy import ndimage as ndi
    S_ = bodies.S
    for (o, s), cells in B.items():
        for c in cells:
            m, t = c[0], c[1]
            if o in TONE_CAP:
                k, cap = TONE_CAP[o]; t[(m == k) & (t > cap)] = cap
            if o in FOOT_LIFT:
                ys = np.nonzero(m.any(1))[0]
                if len(ys):
                    low = np.zeros(m.shape, bool); low[ys.max()-24*S_:] = True
                    lab, n = ndi.label(low & (m == 1), structure=np.ones((3, 3)))
                    for j in range(1, n+1):
                        cj = lab == j
                        if cj.sum() < 6*S_*S_ or (t[cj] == 0).mean() < .6: continue
                        inner = ndi.binary_erosion(cj, np.ones((2*S_+1, 2*S_+1)))
                        t[cj & (t == 0)] = 1; t[inner] = 2     # the far foot's tones as frames 1-2 draw it
            if (o, s) in COAT_LIFT:
                k = COAT_LIFT[(o, s)]; cm = m == k
                if cm.sum() and (t[cm] >= 1).mean() < .15:
                    inner = ndi.binary_erosion(cm, np.ones((4*S_+1, 4*S_+1)))
                    t[inner & (t == 0)] = 1
_lifts()
# QC17: the vest's colour bled into muscular-o4's white sleeves (brown patches where the sleeve's shading was read as
# the vest). Patches of another cloth class mostly ringed by the white sleeve become sleeve, in the ring's tone
SLEEVE_BLEED = {'muscular-o4': 8}
def _sleeve_bleed():
    from scipy import ndimage as ndi
    S_ = bodies.S; k3 = np.ones((3, 3))
    def absorb(m, t, cls, maxpx, frac, into=None):
        lab, n = ndi.label(np.isin(m, cls), structure=k3)
        for j in range(1, n+1):
            cj = lab == j
            if cj.sum() > maxpx: continue
            ring = ndi.binary_dilation(cj, k3) & ~cj; v = m[ring]
            if (v == 9).mean() > .75: continue  # (QC17 leftovers) a strip fenced off by outline is the vest's own, not a bleed (muscular-o4 walk 1 sleeve edge had turned white)
            v = v[(v != 9) & (v != 0)]
            if not len(v): continue
            k = np.bincount(v).argmax()
            if (into is not None and k != into) or (v == k).mean() < frac or k == m[cj][0]: continue
            m[cj] = k; t[cj] = int(np.median(t[ring & (m == k)]))
    for (o, s), cells in B.items():
        for i, c in enumerate(cells):
            m, t = c[0], c[1]
            if o in SLEEVE_BLEED: absorb(m, t, (3, 1), 40*S_*S_, .6, into=SLEEVE_BLEED[o])
_sleeve_bleed()
# QC17 (curvy-e2 side view: no gold clasp at the collar, though all four walk frames show it): the stand sheet draws the
# clasp, but its dark gold was read as shaded skin. The small skin patch set in the collar outline, in front of the
# neck, is the clasp: it takes the walk frames' metal tones
CLASP = {('curvy-e2', 'stand', 1): (80, 52, 3, 5)}     # top row, left column, rows, columns (cell px)
def _clasp():
    for (o, s, i), (y, x, h, w) in CLASP.items():
        m, t = B[(o, s)][i][:2]; box = (slice(y, y+h), slice(x, x+w))
        if (m[box] == 1).mean() < .8: continue          # the sheet changed: leave it
        m[box] = 7; t[box] = 2; t[y+1, x+1:x+w-1] = 3
_clasp()
# QC17 (short-o4 walk frame 4, 'dark seam lines cut across the white sleeve'): a strip of the white shirt shows between
# the sleeve's outline and the vest, so the outline reads as a seam inside one sleeve. The strip becomes vest
BOX_RECLASS = {('short-o4', 'walk-side', 3): [(88, 54, 12, 2, 8, 3, 2), (96, 40, 5, 12, 8, 8, 2),   # (QC17 leftovers: + the sleeve's crease band flattened) top, left, rows, columns, from (class or classes), to, tone
                                              (116, 33, 6, 1, 7, 3, 2), (120, 33, 2, 1, 1, 3, 2)],  # (+ an orange-and-skin fleck on the vest's back edge)
               # QC17 leftovers, 1-2 art px flecks:
               ('curvy-e2', 'walk-side', 1): [(100, 36, 8, 5, (4, 5, 6), 3, 1)],     # #2 buckle sliver + blue fleck between braid and arm
               ('curvy-e2', 'walk-side', 3): [(101, 36, 8, 5, (4, 5, 6), 3, 1), (107, 52, 2, 2, 4, 6, 2)],   # (+ blue fleck in the pouch buckle)
               ('muscular-o4', 'walk-side', 0): [(79, 53, 1, 1, 8, 9, 0)],          # #18 white fleck at the top of the shoulder
               ('muscular-o4', 'walk-side', 2): [(96, 59, 14, 3, 8, 3, 0)],         # #17 white line between vest and far arm
               ('short-o7', 'walk-side', 0): [(110, 33, 7, 9, (8, 1), 3, 1)],       # #25 white fleck at the back of the skirt
               ('gnome-g1', 'walk-side', 2): [(128, 30, 13, 8, 8, 3, 0)],           # #13 grey bits of the far sleeve left of the vest
               ('tall-o6', 'stand', 2): [(64, 44, 17, 22, 5, 3, 1)],                # #29 gold collar peeking round the braid (orange fleck)
               ('tall-t1', 'walk-side', 0): [(152, 9, 1, 2, 3, 9, 0)],
               ('heavy-o3', 'walk-side', 2): [(98, 69, 1, 1, 4, 9, 0)],
               ('curvy-o3', 'walk-side', 0): [(117, 38, 14, 13, 1, 6, (1, 3, 3, 3))]}  # the redrawn tan pouch reads as skin: make it leather like frames 2-4              # far sleeve's blue cuff peeking past the bodice edge              # t1: hem's dangling 1-px column (below: cleared)
def _box_reclass():
    for (o, s, i), boxes in BOX_RECLASS.items():
        for y, x, h, w, a, b, tn in boxes:
            m, t = B[(o, s)][i][:2]; box = (slice(y, y+h), slice(x, x+w)); k = np.isin(m[box], a)
            m[box][k] = b; t[box][k] = np.take(tn, t[box][k]) if isinstance(tn, tuple) else tn   # a tuple maps old tone -> new
_box_reclass()
# QC17 #19 (muscular-o8 front, neckerchief knot): a 1-art-px spur of gold and outline sticks straight up from the knot
CLEAR_BOX = {('muscular-o8', 'stand', 0): [(74, 65, 4, 4, (5, 9))],     # top, left, rows, columns, classes that go
             ('tall-t1', 'walk-side', 0): [(153, 7, 3, 6, (3, 9)), (155, 4, 4, 10, (9,))]}
def _clear_box():
    for (o, s, i), boxes in CLEAR_BOX.items():
        for y, x, h, w, cls in boxes:
            m, t = B[(o, s)][i][:2]; box = (slice(y, y+h), slice(x, x+w)); k = np.isin(m[box], cls)
            m[box][k] = 0; t[box][k] = 0
_clear_box()
# QC17 #16 (muscular-o8 stand, 'colour bleed as smudges and bands' in the blue shirt): the shirt's tones are speckled
# light/dark pixel by pixel. Each pixel of the listed classes takes the commonest tone of its class around it
TONE_SMOOTH = {'muscular-o8': (4,)}
def _tone_smooth():
    from scipy import ndimage as ndi
    for (o, s), cells in B.items():
        if o not in TONE_SMOOTH: continue
        for c in cells:
            m, t = c[0], c[1]
            for k in TONE_SMOOTH[o]:
                km = m == k
                if not km.any(): continue
                cnt = np.stack([ndi.uniform_filter(((t == v) & km).astype(float), 2*bodies.S+1) for v in range(4)])
                t[km] = cnt.argmax(0)[km]
_tone_smooth()
# QC16 #33 (tall-o6): the tall sheets drew the o6 coat a tone lighter than every other o6 (tan, not maroon)
TONE_DOWN = {'tall-o6': 3}
def _tone_down():
    for (o, s), cells in B.items():
        if o not in TONE_DOWN: continue
        for c in cells:
            cm = c[0] == TONE_DOWN[o]
            if cm.any() and (c[1][cm] >= 2).mean() > .25: k = cm & (c[1] > 0); c[1][k] -= 1   # only frames drawn light
_tone_down()
# QC16 #27 / #29 / #35: a white speck inside the coat or on the neck, and 1-px holes between coat and leg. A white speck of
# <= 3 art px ringed by one other colour takes it; a hole of <= 2 art px enclosed by the figure takes the colour round it
SPECK_CELLS = {('tall-o2', 'stand', 0), ('tall-o2', 'walk-side', 3), ('tall-t1', 'stand', 0), ('tall-t1', 'stand', 1)}
def _specks():
    from scipy import ndimage as ndi
    S_ = bodies.S
    for o, s, i in SPECK_CELLS:
        if (o, s) not in B: continue
        m, t = B[(o, s)][i][0], B[(o, s)][i][1]
        for cls_, lim, conn in ((8, 3, np.ones((3, 3))), (0, 2, None)):
            lab, n = ndi.label(m == cls_, structure=conn)
            for j in range(1, n+1):
                c = lab == j
                if c.sum() > lim*S_*S_: continue
                ys, xs = np.nonzero(c)
                if ys.min() == 0 or xs.min() == 0 or ys.max() == m.shape[0]-1 or xs.max() == m.shape[1]-1: continue
                ring = ndi.binary_dilation(c, np.ones((3, 3))) & ~c; v = m[ring]
                if (v == 0).any(): continue
                if cls_ == 8 and (len(set(v.tolist()) - {9}) != 1 or (v == 8).any()): continue
                k = np.bincount(v[v != 9] if (v != 9).any() else v).argmax(); m[c] = k; t[c] = int(np.median(t[ring & (m == k)]))
_specks()
# sweep r44 (gnome-g1 back walk): the image tool drew the waistcoat's back patches red and navy in the walk-back sheet only
# (the stand back has two reds); navy reads as the trousers' cloth, a checkerboard. Above the belt that cloth is the vest's.
VEST_RECLASS = {('gnome-g1', 'walk-back'): (4, 3)}
def _vest_reclass():
    for (o, s), (src, dst) in VEST_RECLASS.items():
        for c in B.get((o, s), ()):
            belt = np.nonzero((c[0] == 6).sum(1) >= 10)[0]
            if not len(belt): continue
            z = c[0][:belt[0]]; z[z == src] = dst
_vest_reclass()
# owner pin r45 (gnome-g1 front 'clothes missing pixels'): the waistcoat's salmon shoulder highlights were read as skin and
# showed as bare patches on the vest tops. Skin pieces near the shoulders walled in by the vest (cloth and its outline,
# no air, no neck/arm skin) are vest in its light tone
VEST_SKIN = ('gnome-g1',)
def _vest_skin():
    from scipy import ndimage as ndi
    S_ = bodies.S
    for (o, s), cells in B.items():
        if o not in VEST_SKIN: continue
        mn = meta_name(o, s)
        if mn not in bodies.META: continue
        for i, c in enumerate(cells):
            px, py = bodies.META[mn][i][:2]; y = py-bodies.YTOP
            m, t = c[0], c[1]
            lab, n = ndi.label(m == 1, structure=np.ones((3, 3)))
            for j in range(1, n+1):
                cj = lab == j; ys = np.nonzero(cj.any(1))[0]
                if cj.sum() > 24*S_*S_ or ys.min() < y or ys.max() > y+14*S_: continue
                ring = ndi.binary_dilation(cj, np.ones((3, 3))) & ~cj; v = m[ring]
                if (v == 0).any() or (v == 1).any() or not np.isin(v, (3, 4)).any(): continue
                k = np.bincount(v[np.isin(v, (3, 4))]).argmax(); m[cj] = k; t[cj] = 2
_vest_skin()
CH = {
 'a': dict(head='h1', o='o1', p=pal('#dfa878', '#33457f', '#2f6e68', '#4a4352', '#c9562e', lea='#6b4630'), eye=(60, 150, 90)),
 'b': dict(head='h2', o='o2', p=pal('#9a5f3a', '#cfc9d6', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#5a3d2c'), eye=(70, 130, 210)),
 'c': dict(head='h3', o='o1', p=pal('#7a4a2e', '#b8432a', '#d8cdb4', '#34507a', '#5f7a3a', lea='#3f3640'), eye=(70, 170, 150)),
 'd': dict(head='h1', o='o2', p=pal('#efc49e', '#d9a93f', '#8a2f3a', '#33363f', '#e3d9c0', lea='#5a3d2c'), eye=(70, 130, 210)),
 'e': dict(head='h2', o='o1', p=pal('#c98d5e', '#3a2f4a', '#3f5f9a', '#5a4a3e', '#d1a038', lea='#6b4630'), eye=(130, 85, 50)),
 'f': dict(head='h3', o='o2', p=pal('#e3ad82', '#6b4a2f', '#2f5f45', '#3f3530', '#b84a32', lea='#4a3428'), eye=(60, 150, 90)),
 'g': dict(head='h5', o='o3', p=pal('#e3ad82', '#8a5a34', '#7a2f3a', '#3f5f7a', '#d1a038', lea='#6b4630'), eye=(70, 130, 210)),
 'h': dict(head='h4', o='o4', p=pal('#c98d5e', '#8e8e96', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), eye=(130, 85, 50)),
 'i': dict(head='h6', o='o3', p=pal('#efc49e', '#2e2a33', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(60, 150, 90)),
 'j': dict(head='kh1', o='k1', p=pal('#e3ad82', '#8a5a34', '#5f7a4a', '#6b5a48', '#c9562e', lea='#8a6a48'), eye=(70, 130, 210)),
 'k': dict(head='kh2', o='k2', p=pal('#c98d5e', '#2e2a33', '#3f5f7a', '#7a4a3a', '#d1a038', lea='#5a3d2c'), eye=(70, 130, 210)),
}
VIEW = {'idle': ('front', 'side', 'back'), 'stand': ('front', 'side', 'back'), 'walk-side': ('side',)*4, 'walk-front': ('front',)*4, 'walk-back': ('back',)*4}
TALL_NECK = 2      # art px (pin r41 'taller bodies still have something weird going on with the necks'): on the BRIEF12 legs-only tall guide the
                   # drawn collars still sit ~2 art px below the head pivot, so the bare neck read long and thin: the head sits this much lower and
                   # the shins grow by as much, so the figure keeps its height (earlier, pin r39: 'increase leg length instead')
SHORT_NECK = 2     # art px (same pin, short bodies): the neck read ~2 art px long there too: the head sits this much lower (no leg change)
NECK_DROP = {'curvy-e2': 2, 'k1': 1, 'k2': 1}   # k1/k2: pin r45 'the children all have giraffe necks'  # art px (pin r43 'giraffe neck'): the elf robe's steep shoulders and low bow leave a long bare neck: head sits lower, all views
SIDE_DROP = {'slim-o5': 2, 'gnome-g1': 2, 'slim-o1': 2}   # QC16 #12 / #24: gnome-g1 and slim-o1 profile necks long too   # art px (pins r41 on slim-o5, 'neck/chest area STILL looks messed up'): in profile the slim robe starts
                   # ~2 art px lower under the jaw than the standard o5's, a long bare neck with a pale band at its base: head lower there
SEAT_SIDE_DROP = {'seat-o3': 5, 'seat-o4': 4} # art px (pins r41 'wheelchair users necks are weird'): seated SIDE views showed several art px more bare neck
                   # than standing (the drawn seated collars sit lower than the guide's shoulders in profile): the head sits this much lower there
# sweep 12-16: in the seated side STAND frame the shoes hung 4-6 art px below the chair's footplate (the push frames sit
# right). The shin is straight there, so a few of its rows go and the feet move up onto the plate
SEAT_FEET_UP = 5   # art px
def feet_up(cell, dy):
    mat, tone = cell; ys = np.nonzero(mat.any(1))[0]; by = ys.max(); r0 = by-6*bodies.S-dy
    m2, t2 = mat.copy(), tone.copy()
    m2[r0:by+1-dy] = mat[r0+dy:by+1]; t2[r0:by+1-dy] = tone[r0+dy:by+1]; m2[by+1-dy:] = 0; t2[by+1-dy:] = 0
    return (m2, t2)
SEAT_LIFT = 0      # art px (pin r40): on the seated guides the jaw rested on the collar (no neck): the head sits this much higher
def longer_legs(img, n):
    """stretch the shins by n px: everything above mid-shin moves up n px, the band just above mid-shin is drawn twice"""
    rows = np.nonzero(img[..., 3].any(1))[0]
    if not len(rows) or rows[0] < n: return img
    # QC16 (tall-o2 hem, tall-o6 / tall-t1 far boot: 1-px comb teeth, a loose fragment): a band at a fixed height cut
    # through slanted hems and lifted feet, so their edges stepped. The band goes where the rows are most alike
    # (straight shins), between the ankles and the knees
    a = img[..., 3] > 0; best = None
    for y in range(rows[-1]-22*bodies.S, rows[-1]-5*bodies.S):
        cost = int((np.any(img[y-1] != img[y-n-1], -1) & (a[y-1] | a[y-n-1])).sum())
        if best is None or cost < best[0]: best = (cost, y)
    ys = best[1]; out = img.copy()
    out[rows[0]-n:ys-n] = img[rows[0]:ys]; out[ys-n:ys] = img[ys-n:ys]
    # QC17 (tall-t1 walk 1: a 2-px dark speck floating under the coat tail): the stretch can leave a cut-off scrap
    from scipy import ndimage as ndi
    a = out[..., 3] > 0; lab, k = ndi.label(a, structure=np.ones((3, 3)))
    if k > 1:
        sz = ndi.sum(a, lab, range(1, k+1))
        for j, z in enumerate(sz):
            if z <= 3*bodies.S**2: out[lab == j+1] = 0
    return out
def get(c, s, i, breath=0, blink=False):
    k = CH[c]; d = VIEW[s][i]
    sw = 0 if s in ('idle', 'stand') else ((-1, 0, -1, 0) if d == 'side' else (-1, 0, 1, 0))[i]
    npx = bodies.META[meta_name(k['o'], s)][i]; tall = k['o'].startswith('tall-')
    if tall: npx = (npx[0], npx[1]+TALL_NECK*bodies.S) + tuple(npx[2:])
    if k['o'].startswith('short-'): npx = (npx[0], npx[1]+SHORT_NECK*bodies.S) + tuple(npx[2:])
    if k['o'] in NECK_DROP: npx = (npx[0], npx[1]+NECK_DROP[k['o']]*bodies.S) + tuple(npx[2:])
    if d == 'side' and k['o'] in SIDE_DROP: npx = (npx[0], npx[1]+SIDE_DROP[k['o']]*bodies.S) + tuple(npx[2:])
    if k['o'].startswith('seat-'): npx = (npx[0], npx[1]-(SEAT_LIFT-(SEAT_SIDE_DROP.get(k['o'], 0) if d == 'side' else 0))*bodies.S) + tuple(npx[2:])
    cell = B[(k['o'], s)][i]
    if k['o'].startswith('seat-') and s == 'stand' and d == 'side': cell = feet_up(cell, SEAT_FEET_UP*bodies.S)
    img = bodies.figure(cell, npx, H[k['head']], d, k['p'], k['eye'], sw, breath, blink, [P[s][i] for P in k.get('props', ()) if s in P])
    img = longer_legs(img, TALL_NECK*bodies.S) if tall else img
    img = _collar_slits(img, npx)
    if d == 'side' and k['o'] in THROAT_BACK: img = _throat(img, npx, THROAT_BACK[k['o']])
    return _white_specks(img) if (k['o'], s, i) in WHITE_SPECK else img
# QC r45: with real collars kept (pin r45), the collar's top and the jaw / hair above it left see-through slits of 1-2 art
# px (backdrop between collar and chin, across the nape). Near the neck, empty pixels with figure right above AND below
# (within 2 art px, inside the outline) or right left AND right (within 1 art px) take the darkest colour beside them: an outline seam
def _collar_slits(img, npx):
    S_ = bodies.S; H_, W_ = img.shape[:2]
    y0, y1 = max(1, npx[1]-4*S_), min(H_-1, npx[1]+10*S_); x0, x1 = max(1, npx[0]-12*S_), min(W_-1, npx[0]+12*S_)
    out = img.copy()
    for _ in range(2):
        fg = out[..., 3] > 0
        def near(dy, dx, n):
            m = np.zeros_like(fg)
            for k in range(1, n+1): m |= np.roll(fg, (dy*k, dx*k), (0, 1))
            return m
        gap = ~fg & near(1, 0, 2*S_) & near(-1, 0, 2*S_)
        gap[:, :max(0, npx[0]-5*S_)] = False; gap[:, npx[0]+5*S_+1:] = False      # across the neck column only
        from scipy import ndimage as ndi
        hl, nh = ndi.label(ndi.binary_fill_holes(fg) & ~fg)                      # and small closed holes near it
        for j in range(1, nh+1):
            if (hl == j).sum() <= 4*S_*S_: gap |= hl == j
        win = np.zeros_like(fg); win[y0:y1, x0:x1] = True; gap &= win
        if not gap.any(): break
        ys, xs = np.nonzero(gap); src = out.copy()
        for y, x in zip(ys, xs):
            nb = src[y-1:y+2, x-1:x+2].reshape(-1, 4); nb = nb[nb[:, 3] > 0]
            if len(nb): out[y, x] = nb[nb[:, :3].sum(1).argmin()]
    return out
# QC17 #6 (dwarf-d1 profile, 'neck as wide as the head, flares from chin to collar, throat has no outline'): the dwarf's
# collar sits high, so the few neck rows between chin and collar ran straight down from the chin tip. In profile the
# throat goes back this many art px behind the chin, with an outline, down to the collar
THROAT_BACK = {'dwarf-d1': 3}
def _throat(img, npx, back):
    S_ = bodies.S; img = img.copy(); c = img[..., :3].astype(int); R, G, B_ = c[..., 0], c[..., 1], c[..., 2]
    al = img[..., 3] > 0; skin = al & (R > G) & (G > B_) & (R-B_ >= 40) & (R+G+B_ >= 200); dark = al & (R+G+B_ < 200)
    y0 = npx[1]; xs = [np.nonzero(skin[y])[0] for y in range(y0-S_, y0+1)]
    xs = [x.max() for x in xs if len(x)]
    if not xs: return img
    chin = max(xs); xT = chin-back*S_
    oc = next((img[y0, x] for x in range(chin+1, min(chin+2*S_+1, img.shape[1])) if dark[y0, x]), np.array([56, 22, 28, 255], img.dtype))
    for r in range(y0+1, y0+10*S_):
        if not skin[r, xT-1]: break                  # the collar
        e = xT
        while e+1 < img.shape[1] and (skin[r, e+1] or dark[r, e+1]): e += 1
        if e+1 < img.shape[1] and al[r, e+1]: continue  # cloth beyond: not the throat edge
        # the first cut rows outline the underside of the chin (skin above them), the rest go to air
        und = skin[r-1, xT+1:e+1] if r == y0+1 else (img[r-1, xT+1:e+1, 3] > 0) & (img[r-1, xT+1:e+1, :3].sum(-1) >= 200)
        img[r, xT+1:e+1] = 0; img[r, xT+1:e+1][und] = oc
        img[r, xT-S_+1:xT+1] = oc
    return img
# QC17 (tall-o2 front: a 2-px white fleck on each shoulder edge): the composed figure lights a short run of the coat's
# outline white. White specks of at most 2 art px take the darkest colour beside them (the outline they sit in)
WHITE_SPECK = {('tall-o2', 'stand', 0)}
def _white_specks(img):
    from scipy import ndimage as ndi
    out = img.copy(); w = (img[..., :3].min(-1) > 200) & (img[..., 3] > 0)
    lab, n = ndi.label(w, structure=np.ones((3, 3)))
    for j in range(1, n+1):
        cj = lab == j
        if cj.sum() > 2*bodies.S**2: continue
        ring = ndi.binary_dilation(cj, np.ones((3, 3))) & ~cj & (img[..., 3] > 0) & ~w
        if not ring.any(): continue
        px = img[ring][:, :3]; out[cj, :3] = px[px.sum(1).argmin()]
    return out
def has(c, s): return (CH[c]['o'], s) in B
def stand(c):
    return 'stand' if (CH[c]['o'], 'stand') in B else 'idle'
