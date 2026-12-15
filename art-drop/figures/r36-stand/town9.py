"""Town atlases r39: the round 8 crowd plus fantasy races (ornament layers ears / tusks / horns, race hairs, race skins).
usage: town9.py <dst assets/cx/spr> [adult looks] [kid looks] [looks per atlas row] [race share 0..1]"""
import numpy as np, sys, random, os
from PIL import Image
sys_argv = sys.argv; sys.argv = sys.argv[:2]
import town8 as T                     # loads faces, hairs, beards, outfits (its __main__ part does not run)
sys.argv = sys_argv
import split, key_fit
from render import ramp
from sheet import pal
r34 = T.r34
dst = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 30; NK = int(sys.argv[3]) if len(sys.argv) > 3 else 8
COLS = int(sys.argv[4]) if len(sys.argv) > 4 else 6; SHARE = float(sys.argv[5]) if len(sys.argv) > 5 else .4
ORN = {n: split.ornament(n) for n in split.EARS+split.TUSKS+split.HORNS if os.path.exists(f'codex39/{n}.png')}
RACEH = {n: split.hair(n, f'codex39/{n}.png') for n in ('hn', 'ho', 'hp', 'hq', 'hr') if os.path.exists(f'codex39/{n}.png')}
T.Hh.update(RACEH)
if os.path.exists('codex39/bg.png'): T.Bd['bg'] = split.hair('bg', 'codex39/bg.png')
def mk(fn, hn, bn=None, orns=()):
    k = '+'.join([fn, hn] + ([bn] if bn else []) + list(orns))
    if k not in r34.H:
        hd = split.combine(T.F[fn], T.Hh[hn], T.Bd[bn] if bn else None, [(o, ORN[o]) for o in orns]); key_fit.backfill(hd); r34.H[k] = hd
    return k
def have(*xs): return [x for x in xs if x in ORN or x in T.Hh]
# race: (ornament choices, women's hairs, men's hairs, skins, horn colours)
NAT = ['#f6d5b8', '#efc49e', '#e3ad82', '#d09a6a', '#b98556', '#9a5f3a', '#7a4a2e', '#5a3524']
RACES = {
    'elf':      ([('ea',), ('eb',), ('ec',)], have('hn', 'hb', 'hg', 'hc', 't5'), have('hn', 'hb', 'hm', 'he'), NAT[:5], None),
    'orc':      ([('ta',), ('tb',)], have('ho', 'hk', 'hf'), have('ho', 'hd', 'hl', 'n7'), ['#7fa65a', '#4f7a4a', '#8a9a6a', '#9aa47a', '#6b7a5a'], None),
    'tiefling': ([('ra',), ('rb',), ('rc',), ('rd',)], have('hr', 'hc', 'ha', 'hh'), have('hr', 'he', 'hd', 'hb'), ['#c8503c', '#b49ad8', '#8a3a4a', '#3f5a9a'] + NAT[2:6], ['#2e2a33', '#4a3a4a', '#d8cbb0', '#5a2f3a']),
    'goblin':   ([('ed',)], have('hd', 'hh', 'hf'), have('hd', 'hl', 'he'), ['#7fa65a', '#9aa45a', '#6b8a4a'], None),
    'fae':      ([('re',), ('ec', 're')], have('hg', 'hc', 'hn', 'hi'), have('hb', 'hm', 'hn'), NAT[:6] + ['#a8c8a0'], ['#8a6a48', '#d8cbb0', '#6b4a2f']),
}
RACES['dwarf'] = ([()], have('hp', 'hk', 'hf'), have('hp', 'hd', 'he'), NAT, None)
RACES['gnome'] = ([()], have('hq', 'hh', 'hd'), have('hq', 'hd', 'hl'), NAT, None)
RACES = {k: v for k, v in RACES.items() if all(o in ORN for os_ in v[0] for o in os_)}
def has_o(o): return (o, 'stand') in r34.B
# race outfits (r39 body types); None = any outfit of the gender. dwarves and gnomes only exist on their own bodies.
RACE_O = {'dwarf': (['dwarf-d2'], ['dwarf-d1']), 'gnome': (['gnome-g2', 'gnome-g1'], ['gnome-g1']),
          'orc': (None, ['muscular-r1', 'muscular-o8', 'muscular-o4']), 'elf': (['curvy-e2', 'slim-e1', 'slim-o5'], ['slim-e1', 'slim-o1']),
          'tiefling': (['tall-t1', 'tall-o6'], ['tall-t1', 'tall-o2'])}
RACE_O = {r: tuple([o for o in xs if has_o(o) and o not in ('tall-o6',)] if xs else None for xs in v) for r, v in RACE_O.items()}
for r in ('dwarf', 'gnome'):
    if r in RACES and not (RACE_O[r][0] or RACE_O[r][1]): RACES.pop(r)
SKIP = {'tall-o6'}  # waiting for a redraw (stand sheet speckled, its feet 5 px above the walk sheets' ground)
BODY_ALT = {}       # human outfits also drawn on other bodies: o -> [bt-o]
for (o, s_) in list(r34.B):
    if s_ == 'stand' and o not in SKIP and '-' in o and o.split('-')[0] in ('tall', 'short', 'slim', 'heavy', 'muscular', 'curvy'): BODY_ALT.setdefault(o.split('-', 1)[1], []).append(o)
if __name__ == '__main__':
    rnd = random.Random(39)
    PARTY = {'knight': dict(head=mk('fe', 'n6', 'ba'), o='o2', p=pal('#c98d5e', '#2e2a33', '#33457f', '#4a4352', '#d1a038', lea='#5a3d2c'), eye=(168, 98, 48)),
             'mage': dict(head=mk('fb', 'hn' if 'hn' in T.Hh else 'hc', None, ('ea',) if 'ea' in ORN else ()), o='o1', p=pal('#efc49e', '#d8b878', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#6b4630'), eye=(64, 196, 96)),
             'rogue': dict(head=mk('fg', 'hd', None, ('rc',) if 'rc' in ORN else ()), o='o4', p={**pal('#b49ad8', '#2e2a33', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), 13: ramp('#3a2f3a')}, eye=(236, 164, 44)),
             'cleric': dict(head=mk('fa', 'hi'), o='o5', p=pal('#efc49e', '#c9a24a', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(64, 140, 250))}
    for n, d in PARTY.items():
        r34.CH['_p'] = d; Image.fromarray(T.atlas('_p')).save(f'{dst}/{n}.png')
    HAIR = ['#2e2a33', '#4a3428', '#6b4a2f', '#8a5a34', '#b8432a', '#c9a24a', '#5a2f3a', '#1e1a22', '#d8b878', '#e8e0d0']
    MAIN = ['#7a4a3a', '#5f7a4a', '#3f5f7a', '#8a6a3a', '#6a4a6a', '#9a4a3a', '#4a6a6a', '#a8884a', '#55607a', '#7a2f3a', '#3a5a4a', '#8a5a6a']
    SEC = ['#4a4352', '#5a4a3e', '#3a3a4e', '#6b5a48', '#34507a', '#3f3530', '#586048', '#70584a']
    ACC = ['#c9562e', '#d1a038', '#5f7a3a', '#2f6e68', '#b84a32', '#e3d9c0', '#8a2f3a', '#3f5f9a']
    LEA = ['#6b4630', '#5a3d2c', '#4a3428', '#3f3640']
    EYE = [(110, 62, 36), (168, 98, 48), (236, 164, 44), (64, 196, 96), (48, 204, 190), (64, 140, 250), (170, 184, 204), (120, 90, 200)]
    def deck(xs):
        d = []
        while True:
            if not d: d = xs[:]; rnd.shuffle(d)
            yield d.pop()
    wf, mf, wh, mh, wo, mo, kh, bd = map(deck, (T.WF, T.MF, T.WH_, T.MH_, T.WO, T.MO, T.KH_, T.BEARDS + [None]*5))
    rdeck = deck(sorted(RACES)); looks = []; seen = set()
    for n in range(N):
        race = next(rdeck) if rnd.random() < SHARE else None
        woman = n % 2 == 0
        for _ in range(50):
            if race:
                orns_, WH, MH, skins, horns = RACES[race]
                ro = RACE_O.get(race, (None, None))[0 if woman else 1]
                if race in ('dwarf', 'gnome') and not ro: woman = not woman; ro = RACE_O[race][0 if woman else 1]
                beard = None if woman or race in ('elf', 'fae', 'goblin') else ('bg' if race == 'dwarf' and 'bg' in T.Bd else next(bd))
                lk = (next(wf) if woman else next(mf), rnd.choice(WH if woman else MH), beard, rnd.choice(ro) if ro else (next(wo) if woman else next(mo)), rnd.choice(orns_), race)
            else:
                lk = (next(wf), next(wh), None, next(wo), (), None) if woman else (next(mf), next(mh), next(bd), next(mo), (), None)
                if lk[3] in BODY_ALT and rnd.random() < .45: lk = lk[:3] + (rnd.choice(BODY_ALT[lk[3]]),) + lk[4:]   # other body shapes
            if lk[:2]+(lk[4],) not in seen: break
        seen.add(lk[:2]+(lk[4],)); looks.append(lk)
    # mobility (r40): a few adults use a cane, a wheelchair, a peg leg or a metal arm
    MOB = []
    if has_o('cane-o2') and has_o('cane-o7'): MOB += [('cane', 'cane-o7', 'cane-o2')]
    if has_o('seat-o3') and has_o('seat-o4'): MOB += [('chair', 'seat-o3', 'seat-o4')]
    MOB += [('peg', None, 'o4'), ('peg', None, 'o9'), ('arm', 'o6', 'o2')]
    props = {}
    for j, (kind, wo_, mo_) in enumerate(MOB):
        n = 3 + j*7
        while n < len(looks) and (looks[n][5] or n in props or (wo_ if looks[n][0] in T.WF else mo_) is None): n += 1   # human looks only
        if n >= len(looks): break
        fn, hn, bn, o, orns, race = looks[n]; woman = fn in T.WF
        o2 = wo_ if woman else mo_
        looks[n] = (fn, hn, bn, o2, orns, race); props[n] = [r34.prop_way(kind, rnd.choice(sorted(r34.PROP_WAYS)))]
    for n in range(NK):
        kf = T.KF[n % 2]; looks.append((kf, next(kh), None, ('k1', 'k2')[n % 2] if kf == 'kb' else 'k1', (), None))
    ROWS = -(-(N+NK)//COLS)
    A = np.zeros((768*ROWS, 1344*COLS, 4), np.uint8); used = []
    for n, (fn, hn, bn, o, orns, race) in enumerate(looks):
        h = mk(fn, hn, bn, orns)
        ha = rnd.choice(T.GREY) if fn in ('fc', 'fh') else rnd.choice(HAIR)
        ma = rnd.choice(MAIN)
        skin = rnd.choice(RACES[race][3]) if race else rnd.choice(NAT[1:])
        p = pal(skin, ha, ma, rnd.choice([c for c in SEC if c != ma]), rnd.choice(ACC), lea=rnd.choice(LEA))
        if race and RACES[race][4]: p[13] = ramp(rnd.choice(RACES[race][4]))
        r34.CH['_f'] = dict(head=h, o=o, p=p, eye=rnd.choice(EYE), props=props.get(n, ()))
        oy, ox = (n//COLS)*768, (n % COLS)*1344
        A[oy:oy+768, ox:ox+1344] = T.atlas('_f'); used.append((race, h, o, [props[n][0]['_kind']] if props.get(n) else []))
    Image.fromarray(A).save(f'{dst}/folk.png'); print(A.shape); [print(u) for u in used]
    fr = np.concatenate([A[(n//COLS)*768:(n//COLS)*768+256, (n % COLS)*1344:(n % COLS)*1344+192] for n in range(N+NK)], 1)
    k = -(-fr.shape[1]//(192*13)); w = -(-fr.shape[1]//k)//192*192+192
    bg = np.full((272*k, w, 3), (58, 66, 84), np.uint8)
    for i in range(k):
        part = fr[:, i*w:(i+1)*w]; m = part[..., 3] > 0; sub = bg[i*272+8:i*272+264, :part.shape[1]]; sub[m] = part[m][:, :3]
    os.makedirs('/mnt/project-files/figures/review/r39/', exist_ok=True)
    Image.fromarray(np.kron(bg, np.ones((2, 2, 1), np.uint8))).save('/mnt/project-files/figures/review/r39/roster-races.png')
