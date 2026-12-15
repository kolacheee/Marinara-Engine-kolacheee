"""Town atlases from the round 8 layers: any face + any hair (+ beard for men) + outfit by gender, many looks.
usage: town8.py <dst assets/cx/spr> [adult looks] [kid looks] [looks per atlas row]"""
import numpy as np, sys, random
from PIL import Image
import round5, split, key_fit
from sheet import pal
r34 = round5.r34
dst = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 30; NK = int(sys.argv[3]) if len(sys.argv) > 3 else 8
COLS = int(sys.argv[4]) if len(sys.argv) > 4 else 6
WF, MF, KF = ['fa', 'fb', 'fc'], ['fg', 'fe', 'fh'], ['kc', 'kb']
F = {n: split.face(n) for n in WF+MF+KF}
HAIRS = ['ha', 'hb', 'hc', 'hd', 'he', 'hf', 'hg', 'hh', 'hi', 'hj', 'hk', 'hl', 'hm']
Hh = {n: split.hair(n) for n in HAIRS}
for n in ('t5', 'n7', 'n3', 'n6', 'c4'): Hh[n] = split.hair_of(r34.H[n], n)
BEARDS = ['ba', 'bb', 'bc', 'bd', 'be', 'bf']
Bd = {n: split.hair(n) for n in BEARDS}
WH_ = ['ha', 'hb', 'hc', 'hf', 'hg', 'hh', 'hi', 'hj', 'hk', 'hm', 't5', 'n3']
MH_ = ['hd', 'he', 'hl', 'hm', 'hb', 'n7', 'n6', 'c4']
KH_ = ['hd', 'hh', 'ha', 'hk', 'hl', 'c4', 'hg', 'hi']
WO = ['o3', 'o1', 'o5', 'o6', 'o7']; MO = ['o4', 'o2', 'o1', 'o8', 'o9', 'o10']
GREY = ['#d8cdb4', '#8e8e96', '#cfc9d6']
def mk(fn, hn, bn=None):
    k = fn+'+'+hn+('+'+bn if bn else '')
    if k not in r34.H:
        hd = split.combine(F[fn], Hh[hn], Bd[bn] if bn else None); key_fit.backfill(hd); r34.H[k] = hd
    return k
def atlas(key):
    A = np.zeros((768, 1344, 4), np.uint8)
    for r, (v, s) in enumerate([(0, 'walk-front'), (1, 'walk-side'), (2, 'walk-back')]):
        ST = r34.stand(key)
        cells = [r34.get(key, ST, v), r34.get(key, ST, v, 1), r34.get(key, ST, v, 0, True)] + [r34.get(key, s, i) for i in range(4)]
        b0 = np.nonzero(cells[0][..., 3].any(1))[0].max(); bw = max(np.nonzero(x[..., 3].any(1))[0].max() for x in cells[3:])
        for k, im in enumerate(cells):
            sh = 255-max(b0, bw); out = np.zeros_like(im); out[sh:] = im[:256-sh] if sh > 0 else im   # one shift per row: idle and walk share the ground (QC r39: head jumped up to 7 px)
            A[r*256:(r+1)*256, k*192:(k+1)*192] = out
    return A
if __name__ == '__main__':
    PARTY = {'knight': dict(head=mk('fe', 'n6', 'ba'), o='o2', p=pal('#c98d5e', '#2e2a33', '#33457f', '#4a4352', '#d1a038', lea='#5a3d2c'), eye=(168, 98, 48)),
             'mage': dict(head=mk('fb', 'hc'), o='o1', p=pal('#e3ad82', '#b8432a', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#6b4630'), eye=(64, 196, 96)),
             'rogue': dict(head=mk('fg', 'hd'), o='o4', p=pal('#9a5f3a', '#4a3428', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), eye=(48, 204, 190)),
             'cleric': dict(head=mk('fa', 'hi'), o='o5', p=pal('#efc49e', '#c9a24a', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(64, 140, 250))}
    for n, d in PARTY.items():
        r34.CH['_p'] = d; Image.fromarray(atlas('_p')).save(f'{dst}/{n}.png')
    rnd = random.Random(15)
    SKIN = ['#efc49e', '#e3ad82', '#dfa878', '#c98d5e', '#9a5f3a', '#7a4a2e', '#5e3a26']
    HAIR = ['#2e2a33', '#4a3428', '#6b4a2f', '#8a5a34', '#b8432a', '#c9a24a', '#5a2f3a', '#1e1a22', '#d8b878']
    MAIN = ['#7a4a3a', '#5f7a4a', '#3f5f7a', '#8a6a3a', '#6a4a6a', '#9a4a3a', '#4a6a6a', '#a8884a', '#55607a', '#7a2f3a', '#3a5a4a', '#8a5a6a']
    SEC = ['#4a4352', '#5a4a3e', '#3a3a4e', '#6b5a48', '#34507a', '#3f3530', '#586048', '#70584a']
    ACC = ['#c9562e', '#d1a038', '#5f7a3a', '#2f6e68', '#b84a32', '#e3d9c0', '#8a2f3a', '#3f5f9a']
    LEA = ['#6b4630', '#5a3d2c', '#4a3428', '#3f3640']
    EYE = [(110, 62, 36), (168, 98, 48), (236, 164, 44), (64, 196, 96), (48, 204, 190), (64, 140, 250), (170, 184, 204), (120, 90, 200)]
    # every combination dealt from shuffled decks, so the looks spread over all faces, hairs, beards and outfits
    def deck(xs):
        d = []
        while True:
            if not d: d = xs[:]; rnd.shuffle(d)
            yield d.pop()
    wf, mf, wh, mh, wo, mo, kh, bd = map(deck, (WF, MF, WH_, MH_, WO, MO, KH_, BEARDS + [None]*5))
    looks = []
    seen = set()
    for n in range(N):
        for _ in range(50):         # no face + hair pair twice: the same head on two bodies still reads as twins
            lk = (next(wf), next(wh), None, next(wo)) if n % 2 == 0 else (next(mf), next(mh), next(bd), next(mo))
            if lk[:2] not in seen: break
        seen.add(lk[:2]); looks.append(lk)
    for n in range(NK):
        kf = KF[n % 2]; looks.append((kf, next(kh), None, ('k1', 'k2')[n % 2] if kf == 'kb' else 'k1'))
    ROWS = -(-(N+NK)//COLS)
    A = np.zeros((768*ROWS, 1344*COLS, 4), np.uint8); used = []
    for n, (fn, hn, bn, o) in enumerate(looks):
        h = mk(fn, hn, bn)
        ha = rnd.choice(GREY) if fn in ('fc', 'fh') else rnd.choice(HAIR)
        ma = rnd.choice(MAIN)
        r34.CH['_f'] = dict(head=h, o=o, p=pal(rnd.choice(SKIN), ha, ma, rnd.choice([c for c in SEC if c != ma]), rnd.choice(ACC), lea=rnd.choice(LEA)), eye=rnd.choice(EYE))
        oy, ox = (n//COLS)*768, (n % COLS)*1344
        A[oy:oy+768, ox:ox+1344] = atlas('_f'); used.append((h, o))
    Image.fromarray(A).save(f'{dst}/folk.png'); print(A.shape, used)
    fr = np.concatenate([A[(n//COLS)*768:(n//COLS)*768+256, (n % COLS)*1344:(n % COLS)*1344+192] for n in range(N+NK)], 1)
    k = -(-fr.shape[1]//(192*13)); w = -(-fr.shape[1]//k)//192*192+192
    bg = np.full((256*k, w, 3), (58, 66, 84), np.uint8)
    for i in range(k):
        part = fr[:, i*w:(i+1)*w]; m = part[..., 3] > 0; sub = bg[i*256:(i+1)*256, :part.shape[1]]; sub[m] = part[m][:, :3]
    Image.fromarray(np.kron(bg, np.ones((2, 2, 1), np.uint8))).save('/mnt/project-files/figures/review/r38/roster-round8.png')
