import numpy as np, faces, r34, heads, sys
from PIL import Image
faces.BG = (58,66,84)
tag = sys.argv[1]; R = '/mnt/project-files/figures/review/r36/'
print('max lost above pivot', max(int((np.nonzero(m)[0]<=heads.AY).sum()) for m in heads.LOST.values()))
def row(spec, views, z=4):
    return np.concatenate([np.array(faces.sheet(c, views, y0, cols=len(views), z=z)) for c, y0 in spec], 1)
top = row([(c,40) for c in 'abcd'], [('stand',0)]); bot = row([('g',40),('h',40),('i',40),('j',84)], [('stand',0)])
Image.fromarray(np.concatenate([top,bot],0)).save(R+f'faces-zoom-{tag}.png')
r1 = row([(c,40) for c in 'abc'], [('stand',1),('stand',2)], 3); r2 = row([(c,40) for c in 'ghi'], [('stand',1),('stand',2)], 3)
r3 = row([('j',84),('k',84)], [('stand',0),('stand',1),('stand',2)], 3)
Image.fromarray(np.concatenate([r1,r2,r3],0)).save(R+f'faces-side-back-{tag}.png')
