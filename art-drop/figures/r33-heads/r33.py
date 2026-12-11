import numpy as np
from PIL import Image
import heads, model, sheet
from sheet import pal, up, onbg
H = {}
for n in ('h1', 'h2', 'h3'):
    H[n], dr = heads.load_head(f'codex/{n}.png'); print(n, 'drift', dr)
CH = {
 'a': dict(head='h1', outfit='outfit_ranger', p=pal('#dfa878', '#33457f', '#2f6e68', '#4a4352', '#c9562e', lea='#6b4630'), eye=(60, 150, 90)),
 'b': dict(head='h2', outfit='outfit_coat', p=pal('#9a5f3a', '#cfc9d6', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#5a3d2c'), eye=(70, 130, 210)),
 'c': dict(head='h3', outfit='outfit_ranger', p=pal('#7a4a2e', '#b8432a', '#d8cdb4', '#34507a', '#5f7a3a', lea='#3f3640'), eye=(70, 170, 150)),
 'd': dict(head='h1', outfit='outfit_coat', p=pal('#efc49e', '#d9a93f', '#8a2f3a', '#33363f', '#e3d9c0', lea='#5a3d2c'), eye=(70, 130, 210)),
 'e': dict(head='h2', outfit='outfit_ranger', p=pal('#c98d5e', '#3a2f4a', '#3f5f9a', '#5a4a3e', '#d1a038', lea='#6b4630'), eye=(130, 85, 50)),
 'f': dict(head='h3', outfit='outfit_coat', p=pal('#e3ad82', '#6b4a2f', '#2f5f45', '#3f3530', '#b84a32', lea='#4a3428'), eye=(60, 150, 90)),
}
POSE = {'idle': model.idle(), **{'walk%d' % i: model.walk(i/8) for i in range(8)}}
def get(c, pn, d):
    k = CH[c]; return heads.figure(H[k['head']], POSE[pn], pn, d, k['outfit'], k['p'], k['eye'])
if __name__ == '__main__':
    D = ('front', 'side', 'back')
    rows = [np.concatenate([onbg(up(get(c, 'idle', d), 3)) for d in D]+[onbg(up(get(c, 'walk%d' % i, 'side'), 3)) for i in (2, 4, 6, 0)], 1) for c in CH]
    Image.fromarray(np.concatenate(rows, 0)).save('out/r33-turnaround-and-walk.png')
    rows = [np.concatenate([onbg(up(get(c, 'idle', d)[26:74, 24:72], 8)) for c in CH], 1) for d in D]
    Image.fromarray(np.concatenate(rows, 0)).save('out/r33-heads.png')
    def gif(name, cells, k=4):
        fr = [Image.fromarray(np.concatenate([onbg(up(get(c, 'walk%d' % i, d), k)) for c, d in cells], 1)) for i in range(8)]
        fr[0].save(name, save_all=True, append_images=fr[1:], duration=110, loop=0)
    gif('out/r33-walk-side.gif', [(c, 'side') for c in CH])
    gif('out/r33-walk-front-back.gif', [('a', 'front'), ('a', 'back'), ('b', 'front'), ('b', 'back'), ('f', 'front'), ('f', 'back')])
    # vs r26
    K = 6
    mine = np.concatenate([onbg(up(get(c, 'idle', 'front')[26:126, 16:80], K), (60, 60, 70)) for c in CH], 1)
    r = Image.open('/mnt/project-files/figures/review/r26/sheet.png').convert('RGB'); sc = 86*K/847
    r = np.array(r.resize((int(r.width*sc), int(r.height*sc)), Image.NEAREST))
    out = np.full((mine.shape[0]+r.shape[0]+10, max(mine.shape[1], r.shape[1]), 3), 40, np.uint8)
    out[:r.shape[0], :r.shape[1]] = r; out[r.shape[0]+10:, :mine.shape[1]] = mine
    Image.fromarray(out).save('out/r33-vs-r26.png')
