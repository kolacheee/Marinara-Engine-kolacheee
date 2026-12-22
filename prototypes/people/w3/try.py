from wear import *; import time; from PIL import Image
t=time.time(); C=cells(W['hoodie']); print(time.time()-t)
sys.path.insert(0,'/home/user/ow/spr/nai')
from lib import *
from w1 import paint
O=r34.B
r=[]
for k in [('stand',0),('stand',1),('stand',2),('walk-side',0),('walk-front',1)]:
    a=paint(C[k]); o=O[('o9',k[0])][k[1]]; e=paint(o); mix=(a//2+e//2); r.append(np.concatenate([a,e,mix],0))
A=np.concatenate(r,1); Image.fromarray(A).resize((A.shape[1]*2,A.shape[0]*2),0).save('/tmp/t.png')
