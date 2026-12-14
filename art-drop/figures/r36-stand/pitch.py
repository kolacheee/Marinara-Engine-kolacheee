import numpy as np, glob, sys
from PIL import Image
def pitch(im, lo=3.5, hi=12.5):
    out=[]
    for ax in (1,0):
        e = np.abs(np.diff(im, axis=ax)).sum(2)
        prof = ((e>60).sum(0) if ax==1 else (e>60).sum(1)).astype(float); prof -= prof.mean()
        ac = np.correlate(prof, prof, 'full')[len(prof)-1:]; ac /= ac[0]
        # score candidate pitches by mean autocorrelation at multiples
        best=None
        for p in np.arange(lo, hi, .01):
            idx = np.round(np.arange(1, 9)*p).astype(int); s = ac[idx].mean()
            if best is None or s > best[0]: best=(s,p)
        out.append((round(best[1],2), round(best[0],2)))
    return out
if __name__=='__main__':
    for p in sorted(glob.glob('codex/*.png')+glob.glob('codex36/*.png')+glob.glob('codex34/*walk2*.png')+glob.glob('codex35/*.png')):
        im = np.array(Image.open(p).convert('RGB').resize((1536,1024), Image.BOX)).astype(int)
        print(p, Image.open(p).size, pitch(im))
