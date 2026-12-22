"""draw every outfit that has a base: run.py [names]"""
from draw import *; import pickle,time,glob,ast
src=open('/home/user/ow/spr/w3/wardrobe.py').read()
import re
meta=pickle.load(open('/home/user/ow/spr/w3/meta.pkl','rb'))
D='/home/user/ow/spr/w3/'; os.makedirs(D+'maps',exist_ok=True); os.makedirs(D+'see',exist_ok=True)
want=sys.argv[1:]; t0=time.time(); SECS=float(os.environ.get('SECS',1e9))
for n,(o,bt,desc,back,kid) in meta.items():
    if want and n not in want: continue
    if os.path.exists(D+f'maps/{n}.pkl') and not want: continue
    for _ in range(200):
        if os.path.exists(D+f'base/{n}.pkl'): break
        time.sleep(3)
    if time.time()-t0>SECS: break
    body={'heavy':'stout heavy ','curvy':'curvy ','muscular':'muscular ','slim':'slender ','dwarf':'short stocky dwarf ','gnome':'tiny gnome '}.get(bt,'child ' if kid else '')
    try:
        C=pickle.load(open(D+f'base/{n}.pkl','rb')); t=time.time(); T,Z=make(n,C,desc,back,seed=3+int(os.environ.get('SEED',0)),who='headless '+body+'mannequin',again=bool(want))
        pickle.dump((T,Z),open(D+f'maps/{n}.pkl','wb')); view(T,Z,D+f'see/{n}.png'); print(n,round(time.time()-t),flush=True)
    except Exception as e: print(n,'FAILED',repr(e)[:200],flush=True); time.sleep(5)
print('done')
