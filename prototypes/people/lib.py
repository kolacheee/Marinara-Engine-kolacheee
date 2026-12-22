"""fast loader: every layer from layers.pkl, without re-reading the drawings"""
import sys,types,pickle,os,random
R='/home/user/ow/fig/art-drop/figures/r36-stand'; os.chdir(R); sys.path[:0]=[R,R+'/../r30-3d','/tmp/stub','/home/user/ow/spr']; os.environ.setdefault('OMP_NUM_THREADS','1')
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
import cachewrap,bodies,heads
D=pickle.load(open('/home/user/ow/spr/'+('layers.pkl' if os.environ.get('RAW') or 'finish' in sys.argv[0] or 'soles' in sys.argv[0] else 'clean.pkl'),'rb')); bodies.WH=D.get('WH',192)
# r34 without its loading part: only the names figure drawing needs
src=open('r34.py').read()
import guide_body_types as g
class Skip(dict): pass
r34=types.ModuleType('r34'); r34.__dict__.update(np=np,os=os,Image=Image,heads=heads,bodies=bodies)
from sheet import pal
from render import ramp
r34.pal,r34.ramp,r34.up=pal,ramp,None
import ast
t=ast.parse(src); keep=[]
for n in t.body:
    if isinstance(n,(ast.FunctionDef,)): keep.append(n)
    elif isinstance(n,ast.Assign) and all(isinstance(x,ast.Name) for x in n.targets) and n.targets[0].id not in ('H','B','PROPS','CH'): keep.append(n)
exec(compile(ast.Module(keep,[]),'r34.py','exec'),r34.__dict__)
r34.B,r34.H,r34.PROPS,r34.CH=D['B'],D['H'],D['PROPS'],{}
bodies.META=D['META']
sys.modules['r34']=r34
import split,key_fit
F,Hh,Bd,ORN=D['F'],D['Hh'],D['Bd'],D['ORN']
def mk(fn,hn,bn=None,orns=()):
    k='+'.join([fn,hn]+([bn] if bn else [])+list(orns))
    if k not in r34.H:
        hd=split.combine(F[fn],Hh[hn],Bd[bn] if bn else None,[(o,ORN[o]) for o in orns]); key_fit.backfill(hd)
        for v in ('front','side'):
            c,t=hd[v][:2]; q=ndi.binary_opening((c==2)&(t==0),np.ones((6,6))); q[heads.AY-4:]=False; hd[v]=(c,np.where(q,1,t))+tuple(hd[v][2:])
        r34.H[k]=hd
    return k
CELLS=[('stand',0),('stand',1),('stand',2)]+[('walk-front',i) for i in range(4)]+[('walk-side',i) for i in range(4)]+[('walk-back',i) for i in range(4)]
def fig(head,o,p,eye=(60,150,90),props=(),cells=CELLS):
    r34.CH['_x']=dict(head=head,o=o,p=p,eye=eye,props=props)
    return [pins(r34.get('_x',s,i)) for s,i in cells]
def pins(img):
    """pinprick see-through holes (up to 6 art px) between arm and body or in the hair close with the darkest colour round them"""
    a=img[...,3]>0; h=ndi.binary_fill_holes(a)&~a; lab,n=ndi.label(h)
    if not n: return img
    img=img.copy()
    for j,sl in enumerate(ndi.find_objects(lab),1):
        sl=tuple(slice(max(0,s.start-1),s.stop+1) for s in sl); c=lab[sl]==j
        if c.sum()>24: continue
        ring=ndi.binary_dilation(c,np.ones((3,3)))&~c; px=img[sl][ring]; px=px[px[:,3]>0]; img[sl][c]=px[px[:,:3].sum(1).argmin()]
    return img
def strip(cs,crop=(30,20,162,256)):
    return np.concatenate([c[crop[1]:crop[3],crop[0]:crop[2]] for c in cs],1)
def on(A,bg=(96,110,128)):
    a=A[...,3:]/255; return (A[...,:3]*a+np.array(bg)*(1-a)).astype(np.uint8)
