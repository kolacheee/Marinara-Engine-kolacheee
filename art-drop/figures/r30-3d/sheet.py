import pickle, numpy as np
import render, model
from render import ramp
from PIL import Image
import os
B = pickle.load(open('bufs.pkl', 'rb')) if os.path.exists('bufs.pkl') else {}
BG = (58, 66, 84)
def pal(skin, hair, c1, c2, acc, lea='#7a5236', met='#d9a93f', wht='#e9e2d0'):
    return {1: ramp(skin, .95), 2: ramp(hair), 3: ramp(c1), 4: ramp(c2), 5: ramp(acc), 6: ramp(lea), 7: ramp(met), 8: ramp(wht)}
def fr(pose, d, hair, outfit, p, eye, style=0):
    bufs = [B[(pose, 'body', d)], B[(pose, hair, d)], B[(pose, outfit, d)]]
    return render.frame(bufs, B[(pose, 'G')], d, p, eye, style)
def up(img, k):
    return np.kron(img, np.ones((k, k, 1), np.uint8))
def onbg(img, bg=BG):
    a = img[..., 3:4]/255.; return (img[..., :3]*a+np.array(bg)*(1-a)).astype(np.uint8)
CH = {
 'a': dict(hair='hair_spiky', outfit='outfit_ranger', p=pal('#dfa878', '#33457f', '#2f6e68', '#4a4352', '#c9562e', lea='#6b4630'), eye=(60, 130, 90)),
 'b': dict(hair='hair_pony', outfit='outfit_coat', p=pal('#9a5f3a', '#cfc9d6', '#6a3f7d', '#3a3a4e', '#d1a038', lea='#5a3d2c'), eye=(60, 110, 190)),
 'c': dict(hair='hair_curls', outfit='outfit_ranger', p=pal('#7a4a2e', '#b8432a', '#d8cdb4', '#34507a', '#5f7a3a', lea='#3f3640'), eye=(60, 150, 140)),
 'd': dict(hair='hair_spiky', outfit='outfit_coat', p=pal('#efc49e', '#d9a93f', '#8a2f3a', '#33363f', '#e3d9c0', lea='#5a3d2c'), eye=(60, 110, 190)),
 'e': dict(hair='hair_pony', outfit='outfit_ranger', p=pal('#c98d5e', '#3a2f4a', '#3f5f9a', '#5a4a3e', '#d1a038', lea='#6b4630'), eye=(110, 70, 45)),
 'f': dict(hair='hair_curls', outfit='outfit_coat', p=pal('#e3ad82', '#6b4a2f', '#2f5f45', '#3f3530', '#b84a32', lea='#4a3428'), eye=(60, 130, 90)),
}
def get(c, pose, d):
    k = CH[c]; return fr(pose, d, k['hair'], k['outfit'], k['p'], k['eye'], 'bdf'.count(c))
if __name__ == '__main__':
    import sys
    K = 5
    rows = []
    for c in CH:
        rows.append(np.concatenate([onbg(up(get(c, 'idle', d), K)) for d in ('front', 'side', 'back')]+
                                   [onbg(up(get(c, 'walk%d' % i, 'side'), K)) for i in (2, 4, 6, 0)], 1))
    Image.fromarray(np.concatenate(rows[:3], 0)).save('out/sheet1.png')
    Image.fromarray(np.concatenate(rows[3:], 0)).save('out/sheet2.png')
