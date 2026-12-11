import pickle, numpy as np
import render, model
from render import ramp
from PIL import Image
B = pickle.load(open('bufs.pkl', 'rb'))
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
 'a': dict(hair='hair_spiky', outfit='outfit_ranger', p=pal('#e8b48c', '#3c5fa8', '#3f7d6a', '#4a4458', '#c8553d'), eye=(70, 140, 90)),
 'b': dict(hair='hair_pony', outfit='outfit_coat', p=pal('#a8693f', '#cfc8d8', '#7b3f8c', '#3b3f55', '#d9a93f'), eye=(60, 120, 200)),
 'c': dict(hair='hair_curls', outfit='outfit_ranger', p=pal('#7a4a2e', '#c0492c', '#e3dccb', '#3d5a80', '#2f8f7f', lea='#3a3340'), eye=(70, 160, 150)),
 'd': dict(hair='hair_spiky', outfit='outfit_coat', p=pal('#f1c9a5', '#e0b64a', '#a8323c', '#2f3440', '#e9e2d0'), eye=(60, 120, 200)),
 'e': dict(hair='hair_pony', outfit='outfit_ranger', p=pal('#d79a6c', '#2c2a33', '#5878b8', '#6b5a48', '#e2c14a'), eye=(120, 80, 50)),
 'f': dict(hair='hair_curls', outfit='outfit_coat', p=pal('#e8b48c', '#6b4a2f', '#2f6b4f', '#4a3a30', '#c8553d'), eye=(70, 140, 90)),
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
