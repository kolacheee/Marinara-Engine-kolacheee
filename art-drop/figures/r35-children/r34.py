import numpy as np, os
from PIL import Image
import heads, bodies
from sheet import pal, up, onbg
H = {n: heads.load_head(f'codex/{n}.png')[0] for n in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'kh1', 'kh2', 'kh3') if os.path.exists(f'codex/{n}.png')}
def tidy(h):
    """Leftover mannequin shoulders (skin far from the neck, below the chin) go; face lines drawn reddish
    (wrinkles) are skin shadow, not lips."""
    for d, (cls, tone) in h.items():
        yy, xx = np.mgrid[:cls.shape[0], :cls.shape[1]]
        sh = (yy >= heads.AY-2) & (np.abs(xx-heads.AX) > 5)
        hair = cls == 2; nh = np.zeros(cls.shape, bool)
        for sy, sx in ((0, 1), (0, -1), (1, 0), (-1, 0)): nh |= np.roll(hair, (sy, sx), (0, 1))
        cls[sh & (cls == 1)] = 0; cls[sh & (cls == 9) & ~nh] = 0
        if d == 'front':
            m = (cls == 12) & (np.abs(xx-heads.AX) > 3); cls[m] = 1; tone[m] = 1
    return h
for _h in H.values(): tidy(_h)
B = {}
for o in ('o1', 'o2', 'o3', 'o4'):
    for s in ('idle', 'walk-side', 'walk-front', 'walk-back'):
        p = f'codex34/{o}-{s}.png'; p2 = p.replace('walk-', 'walk2-')
        if os.path.exists(p2): p = p2
        if os.path.exists(p): B[(o, s)], dr = bodies.load_sheet(p, s); print(o, s, 'drift', dr)
for o in ('k1', 'k2'):
    for s in ('idle', 'walk-side', 'walk-front', 'walk-back'):
        p = f'codex35/{o}-{s}.png'
        if os.path.exists(p): B[(o, s)], dr = bodies.load_sheet(p, 'kid-'+s); print(o, s, 'drift', dr)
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
VIEW = {'idle': ('front', 'side', 'back'), 'walk-side': ('side',)*4, 'walk-front': ('front',)*4, 'walk-back': ('back',)*4}
def get(c, s, i, breath=0, blink=False):
    k = CH[c]; d = VIEW[s][i]
    sw = 0 if s == 'idle' else ((-1, 0, -1, 0) if d == 'side' else (-1, 0, 1, 0))[i]
    return bodies.figure(B[(k['o'], s)][i], bodies.META[('kid-' if k['o'][0] == 'k' else '')+s][i], H[k['head']], d, k['p'], k['eye'], sw, breath, blink)
def has(c, s): return (CH[c]['o'], s) in B
if __name__ == '__main__':
    K = 6
    mine = np.concatenate([onbg(up(get(c, 'idle', 0)[22:126, 16:80], K), (60, 60, 70)) for c in CH], 1)
    r = Image.open('/mnt/project-files/figures/review/r26/sheet.png').convert('RGB'); sc = 88*K/847
    r = np.array(r.resize((int(r.width*sc), int(r.height*sc)), Image.NEAREST))
    out = np.full((mine.shape[0]+r.shape[0]+10, max(mine.shape[1], r.shape[1]), 3), 40, np.uint8)
    out[:r.shape[0], :r.shape[1]] = r; out[r.shape[0]+10:, :mine.shape[1]] = mine
    Image.fromarray(out).save('out/r34-vs-r26.png')
    rows = []
    for c in CH:
        cells = [get(c, 'idle', i) for i in range(3)]
        for s in ('walk-side', 'walk-front', 'walk-back'):
            if has(c, s): cells += [get(c, s, i) for i in range(4)]
        rows.append(np.concatenate([onbg(up(x, 3)) for x in cells], 1))
    w = max(r.shape[1] for r in rows)
    rows = [np.pad(r, ((0, 0), (0, w-r.shape[1]), (0, 0)), constant_values=60) for r in rows]
    Image.fromarray(np.concatenate(rows, 0)).save('out/r34-sheet.png')
    for s in ('walk-side', 'walk-front', 'walk-back'):
        cs = [c for c in CH if has(c, s)]
        if cs:
            fr = [Image.fromarray(np.concatenate([onbg(up(get(c, s, i), 4)) for c in cs], 1)) for i in range(4)]
            fr[0].save(f'out/r34-{s}.gif', save_all=True, append_images=fr[1:], duration=160, loop=0)
