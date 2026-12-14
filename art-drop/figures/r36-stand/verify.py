"""Neck/jaw continuity on every frame (after the astra63-codex verifier): under the head's lowest face pixel in the
pivot column there must be no transparent pixel down to the collar, and the whole figure is one connected shape."""
import numpy as np, r34
from scipy import ndimage as ndi
bad = 0; n = 0
for c in r34.CH:
    for s in ('stand', 'idle', 'walk-side', 'walk-front', 'walk-back'):
        st = r34.stand(c) if s == 'stand' else s
        if not r34.has(c, st): continue
        for i in range(len(r34.VIEW[st])):
            f = r34.get(c, st, i); a = f[..., 3] > 0; n += 1
            k = r34.CH[c]; npx = r34.bodies.META[('kid-' if k['o'][0] == 'k' else '')+st][i]
            x, y = npx
            gaps = [xx for xx in range(x-1, x+2) if not a[y-4:y+8, xx].all()]
            lab, m = ndi.label(a, structure=np.ones((3, 3)))
            sz = np.sort(ndi.sum(a, lab, range(1, m+1)))[::-1] if m else []
            loose = int(sz[1:].sum()) if m > 1 else 0
            if gaps or loose > 0:
                bad += 1; print('FAIL', c, st, i, 'neck gap cols', gaps, 'loose px', loose)
print(n, 'frames checked,', bad, 'failed')
