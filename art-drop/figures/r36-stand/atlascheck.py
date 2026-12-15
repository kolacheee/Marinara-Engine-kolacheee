"""Atlas QC: every cell of a folk/party atlas must be ONE connected figure with no enclosed transparent holes."""
import numpy as np, sys
from PIL import Image
from scipy import ndimage as ndi
A = np.array(Image.open(sys.argv[1])); cols = int(sys.argv[2]) if len(sys.argv) > 2 else 6
bad = 0; n = 0
for oy in range(0, A.shape[0], 768):
    for ox in range(0, A.shape[1], 1344):
        for r in range(3):
            for k in range(7):
                c = A[oy+r*256:oy+(r+1)*256, ox+k*192:ox+(k+1)*192, 3] > 0
                if not c.any(): continue
                n += 1
                lab, m = ndi.label(c, structure=np.ones((3, 3))); sz = np.sort(ndi.sum(c, lab, range(1, m+1)))[::-1]
                holes = ndi.binary_fill_holes(c) & ~c; hl, hn = ndi.label(holes); hs = ndi.sum(holes, hl, range(1, hn+1)) if hn else []
                small = [int(s) for s in hs if s <= 12]
                if m > 1 or small:
                    bad += 1; print('look', (oy//768)*cols+ox//1344, 'row', r, 'col', k, 'pieces', [int(s) for s in sz], 'small holes', small)
print(n, 'cells,', bad, 'with problems')
