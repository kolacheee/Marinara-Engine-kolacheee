import time, pickle, numpy as np, sys
import model
t=time.time()
try: out=pickle.load(open('layers.pkl','rb'))
except Exception: out={}
names = sys.argv[1:] or list(model.LAYERS)
for n in names:
    out[n]=model.build(n); l=out[n]
    v,f=l['v'],l['f']; fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); c=v[f].mean(1)-v.mean(0)
    print(n, len(v), 'outward' if (fn*c).sum()>0 else 'INWARD', round(time.time()-t,1))
pickle.dump(out, open('layers.pkl','wb'))
