import pickle, sys, time, numpy as np
import render, model
from PIL import Image
L = pickle.load(open('layers.pkl', 'rb'))
DIRS = ['front', 'side', 'back']
POSES = [('idle', model.idle())]+[('walk%d' % i, model.walk(i/8)) for i in range(8)]
t = time.time(); out = {}
for pn, pose in POSES:
    G = model.fk(pose)
    for ln, l in L.items():
        v = model.skin(l['v'], l['W'], G)
        for d in DIRS:
            out[(pn, ln, d)] = render.render_layer(v, l['f'], l['fm'], render.camera(d))
    out[(pn, 'G')] = G
    print(pn, round(time.time()-t), flush=True)
pickle.dump(out, open('bufs.pkl', 'wb'), protocol=4)
