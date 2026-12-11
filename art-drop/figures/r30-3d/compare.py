import numpy as np
from PIL import Image
from sheet import CH, get, up, onbg
K = 6
mine = np.concatenate([onbg(up(get(c, 'idle', 'front')[30:126, 16:80], K), (60, 60, 70)) for c in 'abcdef'], 1)
hs = [np.nonzero(get(c, 'idle', 'front')[..., 3].any(1))[0] for c in 'ab']
print('my heights px', [h.max()-h.min()+1 for h in hs])
r = Image.open('/mnt/project-files/figures/review/r26/sheet.png').convert('RGB')
sc = (hs[0].max()-hs[0].min()+1)*K/847
r = r.resize((int(r.width*sc), int(r.height*sc)), Image.NEAREST)
Wd = max(mine.shape[1], r.width)
out = np.full((mine.shape[0]+r.height+10, Wd, 3), 40, np.uint8)
out[:r.height, :r.width] = np.array(r); out[r.height+10:, :mine.shape[1]] = mine
Image.fromarray(out).save('out/vs-r26.png')
