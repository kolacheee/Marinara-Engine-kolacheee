"""r37 round 5: nine key-guide heads with painted necks -> fitted on one outfit in one colouring, checked, review sheets."""
import numpy as np, os, sys
from scipy import ndimage as ndi
from PIL import Image, ImageDraw
import key_fit, heads, bodies, symeyes
r34 = key_fit.r34
IDS = [n for n in ('t5', 't6', 'n1', 'n7', 'n3', 'n4', 'n5', 'n6', 'c4', 'c2', 'c3') if os.path.exists(f'codex37/{n}n.png') or os.path.exists(f'codex37/{n}.png')]
P = r34.CH['u']
EYES = {}
for n in IDS:
    if n not in r34.H:
        r34.H[n] = key_fit.trim(heads.load_head_key(f'codex37/{n}.png'), cut=False, neck=True); r34.H[n]['_behind'] = True; r34.H[n]['_neck'] = True
    BF = key_fit.backfill(r34.H[n]); print(n, 'hair behind neck filled', BF)
    rep = []; c_, t_, ok_ = symeyes.sym(*r34.H[n]['front'], rep); r34.H[n]['front'] = (c_, t_); EYES[n] = (ok_, rep)
def fig(n, o, i, P=P):
    r34.CH['zz'] = dict(head=n, o=o, p=P['p'], eye=P['eye'])
    return r34.get('zz', 'stand', i)
def rgb(f, bg=(58, 66, 84)):
    a = np.zeros(f.shape[:2]+(3,), np.uint8); a[:] = bg; m = f[..., 3] > 0; a[m] = f[m][:, :3]; return a
def check():
    for n in IDS:
        kid = n[0] == 'c'; o = 'k1' if kid else 'o3'
        for i, v in enumerate(('front', 'side', 'back')):
            cls = r34.H[n][v][0]; op = cls > 0
            hh = int((ndi.binary_fill_holes(op) & ~op).sum())
            raw = np.array(Image.open(f'codex37/{n}n.png' if os.path.exists(f'codex37/{n}n.png') else f'codex37/{n}.png').convert('RGB').resize((1536, 1024))).astype(int)
            cell = raw[192:832, 48+i*480:48+(i+1)*480]
            key = int(heads.is_key(cell).sum())
            skin_rows = np.nonzero((cls == 1).any(1))[0]
            f = fig(n, o, i); al = f[..., 3] > 0; l, k = ndi.label(ndi.binary_fill_holes(al) & ~al); sz = ndi.sum(l > 0, l, range(1, k+1)) if k else []
            print(n, v, 'head holes', hh, 'key px left', key, 'skin rows', (int(skin_rows.min()), int(skin_rows.max())) if len(skin_rows) else None, 'small fig holes', int(sum(1 for z in sz if z <= 4)))
def sheets(tag='round5'):
    R = '/mnt/project-files/figures/review/r36/'
    rows = []
    for n in IDS:
        kid = n[0] == 'c'; o = 'k1' if kid else 'o3'; y0 = 84 if kid else 40
        rows.append(np.concatenate([np.kron(rgb(fig(n, o, i))[y0:y0+110, 40:152], np.ones((4, 4, 1), np.uint8)) for i in range(3)], 1))
    half = (len(rows)+1)//2
    pad = lambda rs: np.concatenate(rs+[np.full_like(rows[0], 0)+np.array((58, 66, 84), np.uint8)]*(half-len(rs)), 0)
    Image.fromarray(np.concatenate([pad(rows[:half]), pad(rows[half:])], 1)).save(R+f'faces-{tag}.png')
    figs = []
    for n in IDS:
        kid = n[0] == 'c'; o = 'k1' if kid else 'o3'
        figs.append(np.concatenate([rgb(fig(n, o, i))[:, 30:162] for i in range(3)], 1))
    half = (len(figs)+1)//2
    padf = lambda rs: np.concatenate(rs+[np.full_like(figs[0], 0)+np.array((58, 66, 84), np.uint8)]*(half-len(rs)), 1)
    im = np.concatenate([padf(figs[:half]), padf(figs[half:])], 0)
    Image.fromarray(np.kron(im, np.ones((2, 2, 1), np.uint8))).save(R+f'figures-{tag}.png')
if __name__ == '__main__':
    check(); sheets(*sys.argv[1:])
