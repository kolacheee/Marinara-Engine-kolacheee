import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
R = sys.argv[1]
for n in ('ea', 'eb', 'ec', 'ed'):
    a = np.array(Image.open(f'{n}-in.png').convert('RGB')).astype(int); b = np.array(Image.open(f'out/{n}.png').convert('RGB')).astype(int)
    def ear(x):
        r, g, bb = x[..., 0], x[..., 1], x[..., 2]
        mag = (r > 170) & (g < 110) & (bb > 170); key = (r > 150) & (g > 120) & (bb < 90) & (abs(r-g) < 60)
        return ~mag & ~key
    sl = (slice(0, 1024), slice(1008, 1488))
    ea_, eb_ = ear(a[sl]), ear(b[sl])
    dummy = ~ndi.binary_dilation(ea_ | eb_, iterations=4)
    drift = (np.abs(a[sl]-b[sl]).sum(2) > 60)[dummy].mean()
    m = ndi.binary_dilation(ea_ | eb_, iterations=1)
    out = a.copy(); sub = out[sl]; sub[m] = b[sl][m]; out[sl] = sub
    Image.fromarray(out.astype(np.uint8)).save(f'{R}/{n}.png'); print(n, 'ear px old/new', ea_.sum(), eb_.sum(), 'dummy drift', round(drift, 4))
