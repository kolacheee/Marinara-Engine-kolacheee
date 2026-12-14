"""Town atlases from the round 5 heads, heads paired with outfits by gender: party (4) + townsfolk looks (adults, then kids)."""
import numpy as np, sys, random
from PIL import Image
import round5
from sheet import pal
r34 = round5.r34
dst = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 14; NK = int(sys.argv[3]) if len(sys.argv) > 3 else 6
WOMEN, MEN = ['t5', 'n1', 'n3', 'n5'], ['t6', 'n7', 'n4', 'n6']
FIT = {**{h: ['o3', 'o1', 'o3'] for h in WOMEN}, **{h: ['o4', 'o2', 'o1'] for h in MEN}, 'c4': ['k1'], 'c3': ['k1'], 'c2': ['k2']}
GREY = ['#d8cdb4', '#8e8e96', '#cfc9d6']
def atlas(key):
    A = np.zeros((768, 1344, 4), np.uint8)
    for r, (v, s) in enumerate([(0, 'walk-front'), (1, 'walk-side'), (2, 'walk-back')]):
        ST = r34.stand(key)
        cells = [r34.get(key, ST, v), r34.get(key, ST, v, 1), r34.get(key, ST, v, 0, True)] + [r34.get(key, s, i) for i in range(4)]
        b0 = np.nonzero(cells[0][..., 3].any(1))[0].max(); bw = max(np.nonzero(x[..., 3].any(1))[0].max() for x in cells[3:])
        for k, im in enumerate(cells):
            sh = 255-(b0 if k < 3 else bw); out = np.zeros_like(im); out[sh:] = im[:256-sh] if sh > 0 else im
            A[r*256:(r+1)*256, k*192:(k+1)*192] = out
    return A
PARTY = {'knight': dict(head='n6', o='o2', p=pal('#c98d5e', '#2e2a33', '#33457f', '#4a4352', '#d1a038', lea='#5a3d2c'), eye=(130, 85, 50)),
         'mage': dict(head='t5', o='o1', p=pal('#e3ad82', '#b8432a', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#6b4630'), eye=(60, 150, 90)),
         'rogue': dict(head='n7', o='o4', p=pal('#9a5f3a', '#4a3428', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), eye=(70, 170, 150)),
         'cleric': dict(head='n3', o='o3', p=pal('#efc49e', '#c9a24a', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(70, 130, 210))}
for n, d in PARTY.items():
    r34.CH['_p'] = d; Image.fromarray(atlas('_p')).save(f'{dst}/{n}.png')
rnd = random.Random(11)
SKIN = ['#efc49e', '#e3ad82', '#dfa878', '#c98d5e', '#9a5f3a', '#7a4a2e']
HAIR = ['#2e2a33', '#4a3428', '#6b4a2f', '#8a5a34', '#b8432a', '#c9a24a', '#5a2f3a']
MAIN = ['#7a4a3a', '#5f7a4a', '#3f5f7a', '#8a6a3a', '#6a4a6a', '#9a4a3a', '#4a6a6a', '#a8884a', '#55607a', '#7a2f3a']
SEC = ['#4a4352', '#5a4a3e', '#3a3a4e', '#6b5a48', '#34507a', '#3f3530', '#586048', '#70584a']
ACC = ['#c9562e', '#d1a038', '#5f7a3a', '#2f6e68', '#b84a32', '#e3d9c0', '#8a2f3a', '#3f5f9a']
LEA = ['#6b4630', '#5a3d2c', '#4a3428', '#3f3640']
EYE = [(60, 150, 90), (70, 130, 210), (130, 85, 50), (70, 170, 150), (90, 90, 100)]
adults = [(h, o) for h in WOMEN+MEN for o in dict.fromkeys(FIT[h])]; rnd.shuffle(adults)
# every head once before any repeats
first = []; seen = set()
for h, o in adults:
    if h not in seen: first.append((h, o)); seen.add(h)
adults = first+[c for c in adults if c not in first]
kids = [(h, FIT[h][0]) for h in ('c4', 'c2', 'c3')]
COLS = 5; ROWS = -(-(N+NK)//COLS)
A = np.zeros((768*ROWS, 1344*COLS, 4), np.uint8); used = []
for n in range(N+NK):
    h, o = adults[n % len(adults)] if n < N else kids[(n-N) % len(kids)]
    old = h in ('n4', 'n1')
    ha = rnd.choice(GREY) if h == 'n4' else rnd.choice(HAIR+(GREY[:2] if old else []))
    ma = rnd.choice(MAIN)
    r34.CH['_f'] = dict(head=h, o=o, p=pal(rnd.choice(SKIN), ha, ma, rnd.choice([c for c in SEC if c != ma]), rnd.choice(ACC), lea=rnd.choice(LEA)), eye=rnd.choice(EYE))
    oy, ox = (n//COLS)*768, (n % COLS)*1344
    A[oy:oy+768, ox:ox+1344] = atlas('_f'); used.append((h, o))
Image.fromarray(A).save(f'{dst}/folk.png'); print(A.shape, used)
fr = np.concatenate([A[(n//COLS)*768:(n//COLS)*768+256, (n % COLS)*1344:(n % COLS)*1344+192] for n in range(N+NK)], 1)
half = fr.shape[1]//2
bg = np.full((fr.shape[0]*2, half, 3), (58, 66, 84), np.uint8)
for i, part in enumerate((fr[:, :half], fr[:, half:])):
    m = part[..., 3] > 0; bg[i*256:(i+1)*256][m] = part[m][:, :3]
Image.fromarray(np.kron(bg, np.ones((2, 2, 1), np.uint8))).save('/mnt/project-files/figures/review/r36/roster-round5.png')
