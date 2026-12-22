"""hairs, hats and parts worn by a face, at game grain"""
from bake3 import *; from PIL import ImageDraw
def one(L,k=2):
    p=pal(L.get('skin','#dba87c'),L.get('hc','#8a4a2a'),L.get('mc','#34507a'),'#c9b48a','#b8442e',lea='#6b4630',met='#d9a93f',wht='#e9e2d0'); p[13]=ramp('#d8cbb0'); h=r34.H[mk3(L)]
    im=np.kron(np.concatenate([on(heads.colour_head(h[v][:2],p,(90,140,80)))[10:112] for v in VS],1),np.ones((k,k,1),np.uint8)); im=Image.fromarray(im); ImageDraw.Draw(im).text((4,2),L['n'],fill=(255,255,0)); return np.array(im)
J=[]
for i,n in enumerate(k for k,q in hm.items() if q['kind']=='hair'): J.append(dict(n=n,face=('fa','fg','fb','fe')[i%4],hair=n))
for i,n in enumerate(k for k,q in hm.items() if q['kind']=='hat'): J.append(dict(n=n,face=('fg','fa','fe','fb')[i%4],hair=('hd','hb','n6','hc')[i%4],hat=n))
for i,n in enumerate(k for k,q in hm.items() if q['kind']=='orn'): J.append(dict(n=n,face=('fa','fg')[i%2],hair=('ha','hd')[i%2],orn=[n]))
a,b=int(sys.argv[2]),int(sys.argv[3]); T=[]
for x in J[a:b]:
    try: T.append(one(x))
    except Exception as e: print(x,repr(e)[:200])
while len(T)%4: T.append(np.zeros_like(T[0]))
Image.fromarray(np.concatenate([np.concatenate(T[i:i+4],1) for i in range(0,len(T),4)],0)).save(sys.argv[1]); print(len(J))
