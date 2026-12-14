"""Townsfolk looks: random head x outfit x palette combos -> one atlas (looks stacked, each 7 cols x 3 views of 96x128)."""
import numpy as np, sys, random, os
from PIL import Image
import r34, bodies
from sheet import pal
N = int(sys.argv[2]) if len(sys.argv) > 2 else 12; NK = int(sys.argv[3]) if len(sys.argv) > 3 else 0
rnd = random.Random(7)
SKIN = ['#efc49e', '#e3ad82', '#dfa878', '#c98d5e', '#9a5f3a', '#7a4a2e']
HAIR = ['#2e2a33', '#4a3428', '#6b4a2f', '#8a5a34', '#b8432a', '#c9a24a', '#d8cdb4', '#8e8e96', '#5a2f3a']
MAIN = ['#7a4a3a', '#5f7a4a', '#3f5f7a', '#8a6a3a', '#6a4a6a', '#9a4a3a', '#4a6a6a', '#a8884a', '#55607a', '#7a2f3a']
SEC = ['#4a4352', '#5a4a3e', '#3a3a4e', '#6b5a48', '#34507a', '#3f3530', '#586048', '#70584a']
ACC = ['#c9562e', '#d1a038', '#5f7a3a', '#2f6e68', '#b84a32', '#e3d9c0', '#8a2f3a', '#3f5f9a']
LEA = ['#6b4630', '#5a3d2c', '#4a3428', '#3f3640']
EYE = [(60, 150, 90), (70, 130, 210), (130, 85, 50), (70, 170, 150), (90, 90, 100)]
ALLO = sorted({o for o, s in r34.B if all((o, x) in r34.B for x in ('idle', 'walk-side', 'walk-front', 'walk-back'))})
HEADS = [h for h in sorted(r34.H) if h[0] != 'k']; OUTS = [o for o in ALLO if o[0] != 'k']
KH = [h for h in sorted(r34.H) if h[0] == 'k']; KO = [o for o in ALLO if o[0] == 'k']
print('heads', HEADS, 'outfits', OUTS)
combos = [(h, o) for h in HEADS for o in OUTS]; rnd.shuffle(combos)
kc = [(h, o) for h in KH for o in KO]; rnd.shuffle(kc)
A = np.zeros((384*(N+NK), 672, 4), np.uint8); used = []
for n in range(N+NK):
    h, o = combos[n % len(combos)] if n < N else kc[(n-N) % len(kc)]
    sk = rnd.choice(SKIN); ha = rnd.choice(HAIR if n < N else [c for c in HAIR if c not in ('#d8cdb4', '#8e8e96')]); ma = rnd.choice(MAIN)
    se = rnd.choice([c for c in SEC if c != ma]); ac = rnd.choice(ACC)
    r34.CH['_'] = dict(head=h, o=o, p=pal(sk, ha, ma, se, ac, lea=rnd.choice(LEA)), eye=rnd.choice(EYE))
    for r, (v, s) in enumerate([(0, 'walk-front'), (1, 'walk-side'), (2, 'walk-back')]):
        cells = [r34.get('_', 'idle', v), r34.get('_', 'idle', v, 1), r34.get('_', 'idle', v, 0, True)] + [r34.get('_', s, i) for i in range(4)]
        b0 = np.nonzero(cells[0][..., 3].any(1))[0].max(); bw = max(np.nonzero(x[..., 3].any(1))[0].max() for x in cells[3:])
        for k, im in enumerate(cells):
            sh = 127-(b0 if k < 3 else bw); out = np.zeros_like(im); out[sh:] = im[:128-sh] if sh > 0 else im
            A[n*384+r*128:n*384+(r+1)*128, k*96:(k+1)*96] = out
Image.fromarray(A).save(f'{sys.argv[1]}/folk.png'); print(A.shape)
fr = np.concatenate([A[n*384:n*384+128, :96] for n in range(N+NK)], 1)
bg = np.full((*fr.shape[:2], 3), (60, 60, 70), np.uint8); m = fr[..., 3] > 0; bg[m] = fr[m][:, :3]
Image.fromarray(bg).resize((bg.shape[1]*3, bg.shape[0]*3), Image.NEAREST).save('out/folk-roster.png')
