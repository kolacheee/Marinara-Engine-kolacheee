# Night emission masks for facade textures: lit window panes keep a warm (or cyan) glow, everything else black.
# Office and cyberpunk facades have lit panes drawn in; brick and concrete get every third or fourth glass pane lit.
import json, sys
import numpy as np
from PIL import Image
def label(g):
    lab = np.zeros(g.shape, int); n = 0
    for y, x in zip(*np.nonzero(g)):
        if lab[y, x]: continue
        n += 1; st = [(y, x)]
        while st:
            j, i = st.pop()
            if j < 0 or i < 0 or j >= g.shape[0] or i >= g.shape[1] or not g[j, i] or lab[j, i]: continue
            lab[j, i] = n; st += [(j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)]
    return lab, n
M = 'assets/m'
m = json.load(open('codex/modern/modern_manifest.json'))
hexs = lambda k: [tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for h in m['palette_hex'][k]]
def mask_of(a, cols):
    k = np.zeros(a.shape[:2], bool)
    for c in cols: k |= (a == c).all(-1)
    return k
def save(n, a, k, col=None):
    out = np.zeros_like(a)
    if col is None: out[k] = np.clip(a[k].astype(int) * 1.15, 0, 255)
    else: out[k] = col
    Image.fromarray(out.astype(np.uint8)).save(f'{M}/{n}_em.png')
for n in ['modern_facade_office']:
    a = np.asarray(Image.open(f'{M}/{n}.png').convert('RGB')); save(n, a, mask_of(a, hexs('lit_glass')))
for n, every in [('modern_facade_brick', 3), ('modern_facade_concrete', 4)]:
    a = np.asarray(Image.open(f'{M}/{n}.png').convert('RGB')); g = mask_of(a, hexs('glass'))
    lab, cnt = label(g); k = np.zeros_like(g)
    for i in range(1, cnt + 1):
        if (i * 7 + 3) % every == 0: k |= lab == i
    save(n, a, k, (236, 196, 128)); print(n, cnt, 'panes')
for n in ['cyber_facade_mega', 'cyber_facade_stack']:
    a = np.asarray(Image.open(f'{M}/{n}.png').convert('RGB'))
    save(n, a, mask_of(a, [(192, 140, 87), (228, 190, 126), (78, 158, 170), (176, 215, 198)]))
print('ok')
