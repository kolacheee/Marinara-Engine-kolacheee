import sys; sys.path.insert(0,'/home/user/ow/spr')
from lib import *; from PIL import ImageDraw
P=pal('#e3ad82','#8a5a34','#5f7a4a','#3f5f7a','#d1a038',lea='#5a3d2c'); P[13]=ramp('#d8cbb0')
L=[]
for h in sorted(Hh): L.append((h,mk('fb' if h not in ('hd','he','hl','n7','n6','ho') else 'fg',h),'o9'))
for b in sorted(Bd): L.append((b,mk('fe','hd' if b!='bg' else 'hp',b),'o9'))
for o in sorted(ORN): L.append((o,mk('fa','hf',None,(o,)),'o9')); 
for o in ('ea','rb','re','ra'): L.append((o+'+hc',mk('fg','hc',None,(o,)),'o9'))
for f in sorted(F): L.append((f,mk(f,'hf'),'o9'))
C=[('stand',0),('stand',1),('stand',2),('walk-side',0),('walk-front',0)]
rows=[]
for n,h,o in L:
    r=strip(fig(h,o,P,cells=C),(40,0,152,150)); rows.append((n,on(r)))
per=3; hh,ww=rows[0][1].shape[:2]
for pg in range(0,len(rows),18):
    G=rows[pg:pg+18]; S=np.zeros((hh*6,ww*per,3),np.uint8)
    for j,(n,r) in enumerate(G): S[(j//per)*hh:(j//per+1)*hh,(j%per)*ww:(j%per+1)*ww]=r
    im=Image.fromarray(S).resize((ww*per*1,hh*6*1),0); d=ImageDraw.Draw(im)
    for j,(n,_) in enumerate(G): d.text(((j%per)*ww+3,(j//per)*hh+2),n,fill=(255,255,0))
    im.save(f'/tmp/qc2-{pg//18}.png'); print(im.size)
