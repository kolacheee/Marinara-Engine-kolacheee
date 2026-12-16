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
for _o in sorted({o for o, _ in B}):      # one outfit's walk sheets keep the stand sheet's colour families
    bodies.harmonise({s: B[(o, s)] for o, s in B if o == _o})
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
NECK_DROP = {'curvy-e2': 2}  # art px (pin r43 'giraffe neck'): the elf robe's steep shoulders and low bow leave a long bare neck: head sits lower, all views
SIDE_DROP = {'slim-o5': 2}   # art px (pins r41 on slim-o5, 'neck/chest area STILL looks messed up'): in profile the slim robe starts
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
    ys = rows[-1]-12*bodies.S; out = img.copy()
    out[rows[0]-n:ys-n] = img[rows[0]:ys]; out[ys-n:ys] = img[ys-n:ys]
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
    return longer_legs(img, TALL_NECK*bodies.S) if tall else img
def has(c, s): return (CH[c]['o'], s) in B
def stand(c):
    return 'stand' if (CH[c]['o'], 'stand') in B else 'idle'
