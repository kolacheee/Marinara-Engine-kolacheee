import numpy as np, sys
from scipy import ndimage as ndi
from PIL import Image
import heads, r34, faces
from sheet import pal
faces.BG = (58,66,84)
def trim(h, cut=True, neck=False):
    out = {}
    for v,(cls,tone) in h.items():
        cls = cls.copy(); below = np.arange(cls.shape[0])[:,None] > heads.AY+heads.S
        if cut: cls[below & (cls==1)] = 0
        # near the pivot only what hangs straight down from the face stays (shoulder-top blends otherwise)
        cols = np.nonzero(np.isin(cls[heads.AY-6:heads.AY-2], (1,12,10)).any(0))[0]
        if len(cols):
            ok = np.zeros(heads.WW, bool); ok[cols.min():cols.max()+1] = True
            near = (np.arange(cls.shape[0])[:,None] >= heads.AY-1) & ~ok[None,:]
            if not neck: cls[near & np.isin(cls,(1,10,11,12))] = 0     # never dark: hair outlines and deep hair shadow live there
        # dark below the pivot stays only if it touches hair/accessory
        keep = ndi.binary_dilation(np.isin(cls,(2,5)), np.ones((3,3)), iterations=2)
        if not neck: cls[below & (cls==9) & ~keep] = 0      # neck-marker outline redrawn dark: not hair, goes
        if cut: cls[below & np.isin(cls,(10,11,12))] = 0
        # neck-marker blends: lips never sit below the pivot or on the back view; no skin under the hair in back view
        if neck:      # the painted shadow under the jaw is reddish and reads as lip colour: it is skin in shadow, not a hole
            sh = (np.arange(cls.shape[0])[:,None] > heads.AY) & (cls==12)
            tone = tone.copy(); cls[sh] = 1; tone[sh] = 1
        if neck:      # stray dots painted inside the neck: tiny non-skin specks fully surrounded by neck skin become skin
            nb = np.arange(cls.shape[0])[:,None] > heads.AY
            lab_, n_ = ndi.label((cls != 1) & (cls > 0) & nb)
            for j_ in range(1, n_+1):
                c_ = lab_ == j_
                if c_.sum() > 6: continue
                ring = ndi.binary_dilation(c_, np.ones((3,3))) & ~c_
                if (cls[ring] == 1).all():
                    cls[c_] = 1; tone[c_] = int(np.median(tone[ring]))
            for t_ in range(0, 5):           # same for specks of a different skin tone
                lab_, n_ = ndi.label((cls == 1) & (tone == t_) & nb)
                for j_ in range(1, n_+1):
                    c_ = lab_ == j_
                    if c_.sum() > 6: continue
                    ring = ndi.binary_dilation(c_, np.ones((3,3))) & ~c_
                    if (cls[ring] == 1).all() and len(set(tone[ring].tolist())) == 1: tone[c_] = tone[ring][0]
        cls[below & (cls==12)] = 0
        if v == 'back': cls[cls==12] = 0
        if v == 'back' and not neck: cls[below & np.isin(cls,(1,10,11))] = 0
        lab,n = ndi.label(cls>0, structure=np.ones((3,3)))
        if n>1:
            sz = ndi.sum(cls>0, lab, range(1,n+1)); cls[lab != 1+int(np.argmax(sz))] = 0
        out[v] = (cls,tone)
    return out
for n in ('t1','t2'):
    r34.H[n] = trim(heads.load_head_key(f'codex37/{n}.png'))
r34.CH['m'] = dict(head='t1', o='o3', p=pal('#e3ad82', '#5a3a2a', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(60,150,90))
r34.CH['n'] = dict(head='t2', o='o4', p=pal('#c98d5e', '#2e2a33', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), eye=(70,130,210))
r34.CH['o'] = dict(head='t1', o='o1', p=pal('#efc49e', '#b8432a', '#2f6e68', '#4a4352', '#c9562e', lea='#6b4630'), eye=(70,130,210))
r34.CH['p'] = dict(head='t2', o='o2', p=pal('#9a5f3a', '#8a5a34', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#5a3d2c'), eye=(130,85,50))
for n in ('t3','t4'):
    r34.H[n] = trim(heads.load_head_key(f'codex37/{n}.png'), cut=False)
r34.CH['q'] = dict(head='t3', o='o3', p=pal('#e3ad82', '#d8cdb4', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(60,150,90))
r34.CH['r'] = dict(head='t4', o='o4', p=pal('#c98d5e', '#5a3a2a', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), eye=(70,130,210))
r34.CH['s'] = dict(head='t3', o='o1', p=pal('#9a5f3a', '#2e2a33', '#2f6e68', '#4a4352', '#c9562e', lea='#6b4630'), eye=(130,85,50))
r34.CH['t'] = dict(head='t4', o='o2', p=pal('#efc49e', '#b8432a', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#5a3d2c'), eye=(60,150,90))
import os
for n in ('t5','t6'):
    if os.path.exists(f'codex37/{n}.png'):
        nk = os.path.exists(f'codex37/{n}n.png')
        r34.H[n] = trim(heads.load_head_key(f'codex37/{n}n.png' if nk else f'codex37/{n}.png'), cut=False, neck=nk); r34.H[n]['_behind'] = True; r34.H[n]['_neck'] = nk
r34.CH['u'] = dict(head='t5', o='o3', p=pal('#e3ad82', '#8a5a34', '#3f5f7a', '#6a4a6a', '#b84a32', lea='#4a3428'), eye=(60,150,90))
r34.CH['v'] = dict(head='t6', o='o4', p=pal('#c98d5e', '#2e2a33', '#5f7a4a', '#6b5a48', '#c9562e', lea='#5a3d2c'), eye=(70,130,210))
r34.CH['w'] = dict(head='t5', o='o1', p=pal('#9a5f3a', '#b8432a', '#2f6e68', '#4a4352', '#c9562e', lea='#6b4630'), eye=(130,85,50))
r34.CH['x'] = dict(head='t6', o='o2', p=pal('#efc49e', '#cfc9d6', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#5a3d2c'), eye=(60,150,90))
def main3():
    R = '/mnt/project-files/figures/review/r36/'
    row = lambda cs, views, z: np.array(faces.sheet(cs, views, 40, cols=len(cs)*len(views), z=z))
    Image.fromarray(np.concatenate([row('uvwx', [('stand',0)], 4), row('acgi', [('stand',0)], 4)],0)).save(R+'faces-zoom-keytest3.png')
    Image.fromarray(np.concatenate([row('uv', [('stand',1),('stand',2)], 3), row('wx', [('stand',1),('stand',2)], 3)],0)).save(R+'faces-side-back-keytest3.png')
    fs=[]
    for c in 'uvwx':
        for i in range(3):
            f = r34.get(c, r34.stand(c), i); a = np.zeros(f.shape[:2]+(3,),np.uint8); a[:] = faces.BG; m=f[...,3]>0; a[m]=f[m][:,:3]; fs.append(a[:, 30:162])
    im = np.concatenate(fs,1); Image.fromarray(im).resize((im.shape[1]*2, im.shape[0]*2), Image.NEAREST).save(R+'figures-keytest3.png')
def main2():
    R = '/mnt/project-files/figures/review/r36/'
    row = lambda cs, views, z: np.array(faces.sheet(cs, views, 40, cols=len(cs)*len(views), z=z))
    Image.fromarray(np.concatenate([row('qrst', [('stand',0)], 4), row('acgi', [('stand',0)], 4)],0)).save(R+'faces-zoom-keytest2.png')
    Image.fromarray(np.concatenate([row('qr', [('stand',1),('stand',2)], 3), row('st', [('stand',1),('stand',2)], 3)],0)).save(R+'faces-side-back-keytest2.png')
    fs=[]
    for c in 'qrstacgi':
        f = r34.get(c, r34.stand(c), 0); a = np.zeros(f.shape[:2]+(3,),np.uint8); a[:] = faces.BG; m=f[...,3]>0; a[m]=f[m][:,:3]; fs.append(a)
    im = np.concatenate(fs,1); Image.fromarray(im).resize((im.shape[1]*2, im.shape[0]*2), Image.NEAREST).save(R+'figures-keytest2.png')
if __name__ == '__main__':
    main3(); sys.exit()
    R = '/mnt/project-files/figures/review/r36/'
    row = lambda cs, views, z: np.array(faces.sheet(cs, views, 40, cols=len(cs)*len(views), z=z))
    top = row('mnop', [('stand',0)], 4); bot = row('acgi', [('stand',0)], 4)
    Image.fromarray(np.concatenate([top,bot],0)).save(R+'faces-zoom-keytest.png')
    sb = np.concatenate([row('mn', [('stand',1),('stand',2)], 3), row('op', [('stand',1),('stand',2)], 3)],0)
    Image.fromarray(sb).save(R+'faces-side-back-keytest.png')
    # full figures
    fs=[]
    for c in 'mnopacgi':
        f = r34.get(c, r34.stand(c), 0); a = np.zeros(f.shape[:2]+(3,),np.uint8); a[:] = faces.BG; m=f[...,3]>0; a[m]=f[m][:,:3]; fs.append(a)
    im = np.concatenate(fs,1); Image.fromarray(im).resize((im.shape[1]*2, im.shape[0]*2), Image.NEAREST).save(R+'figures-keytest.png')

def backfill(h):
    """Front view: where the BACK view shows hair right across the neck, that hair hangs behind the neck, so the empty
    spots between the hair left and right of the neck are hair in deep shadow (n3 tails: back = one mass, front = two tails with holes)."""
    fc, ft = h['front'][:2]; bc = h['back'][0]; fc = fc.copy(); ft = ft.copy(); n = 0
    hb = np.isin(bc, (2, 5, 9)); hf = np.isin(fc, (2, 5, 9))
    for y in range(heads.AY-8, fc.shape[0]):
        if not hb[y, heads.AX-4:heads.AX+5].all(): continue
        xs = np.nonzero(hf[y])[0]
        if len(xs) < 2 or xs.min() > heads.AX-6 or xs.max() < heads.AX+6: continue
        # only the gap the neck sits in, between the nearest hair left and right of it (not the gaps under side braids:
        # QC r39 found flat hair slabs there)
        L = [x for x in range(heads.AX, -1, -1) if hf[y, x]]; R = [x for x in range(heads.AX, fc.shape[1]) if hf[y, x]]
        if not L or not R: continue
        lo, hi = L[0], R[0]
        m = np.zeros(fc.shape[1], bool); m[lo:hi+1] = True; m &= (fc[y] == 0) & hb[y]
        fc[y, m] = 2; ft[y, m] = 0; n += int(m.sum())
    h['front'] = (fc, ft); return n
