"""pack baked looks into the game: pack.py <set>=<looks.json>:<share> ... -> people/<set>/<id>.bin + people.json"""
import sys,json,zlib,os,numpy as np,glob
from PIL import Image
sys.path.insert(0,'/home/user/ow/spr/w3'); from light import light
G='/home/user/ow/src/packages/client/public/hd2d/assets/people'; os.makedirs(G,exist_ok=True)
J=json.load(open(G+'/people.json')) if os.path.exists(G+'/people.json') else {}
for a in sys.argv[1:]:
    s,r=a.split('='); f,sh=r.split(':'); L=[]
    for q in f.split('+'):
        for x in json.load(open(q)): x['dir']=x.get('dir') or (f'/home/user/ow/spr/w3/baked/{s}' if '/w3/' in q else '/home/user/ow/spr/out'); L.append(x)
    assert len({x['id'] for x in L})==len(L); d=f'{G}/{s}'; os.makedirs(d,exist_ok=True); [os.remove(x) for x in glob.glob(d+'/*.bin')]
    J[s]=dict(share=float(sh),looks=[{k:v for k,v in dict(id=x['id'],sex=x['sex'],race=x['race'],kid=x.get('kid'),old=(x.get('face') in('fc','fh')) or None,aid=bool(x.get('props')) or None,role=x.get('role'),colours=x.get('colours')).items() if v} for x in L])
    t=0
    for x in L:
        b=zlib.compress(light(np.array(Image.open(f"{x.get('dir','/home/user/ow/spr/out')}/{x['id']}.png"))).tobytes(),9); t+=len(b); open(f"{d}/{x['id']}.bin",'wb').write(b)
    print(s,len(L),t//1024,'KB')
open(G+'/people.json','w').write(json.dumps(J,separators=(',',':'))+'\n')
