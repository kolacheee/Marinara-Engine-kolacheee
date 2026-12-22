"""contact sheet of baked looks: front/side/back stand + walk side 1 + walk front 2"""
import sys,json; sys.path.insert(0,'/home/user/ow/spr')
from bake import *; import random; from PIL import ImageDraw
d,lk,out=sys.argv[1:4]; L=json.load(open(lk)); want=sys.argv[4].split(',') if len(sys.argv)>4 else None
L=[x for x in L if not want or any(x['id'].startswith(w) for w in want)]
SK={'human':['#efc49e','#d09a6a','#9a5f3a','#7a4a2e'],'elf':['#f6d5b8','#e3ad82','#b98556'],'orc':['#7fa65a','#4f7a4a','#9aa47a'],'tiefling':['#c8503c','#b49ad8','#3f5a9a','#8a3a4a'],'goblin':['#7fa65a','#9aa45a'],'fae':['#f6d5b8','#a8c8a0']}
HA=['#2e2a33','#4a3428','#8a5a34','#b8432a','#c9a24a','#d8cdb4']; MA=['#7a4a3a','#5f7a4a','#3f5f7a','#6a4a6a','#9a4a3a','#4a6a6a','#a8884a','#55607a']
L=[x for x in L if os.path.exists(f"{d}/{x['id']}.png")]; T=[]; rnd=random.Random(4); per=int(sys.argv[5]) if len(sys.argv)>5 else 4
for x in L:
    a=np.array(Image.open(f"{d}/{x['id']}.png")); p=pal(rnd.choice(x.get('skins') or SK.get(x['race'],SK['human'])),'#b8b8c0' if x.get("face") in('fc','fh') else rnd.choice(HA),rnd.choice(MA),rnd.choice(['#4a4352','#5a4a3e','#34507a','#586048']),rnd.choice(['#d1a038','#c9562e','#2f6e68','#e3d9c0']),lea=rnd.choice(['#6b4630','#4a3428'])); p[13]=ramp(x.get('horn','#d8cbb0'))
    c=lambda r,k:a[r*216:(r+1)*216,k*128:(k+1)*128]
    im=np.concatenate([colour(c(*q),p) for q in ((0,0),(1,0),(2,0),(1,3),(0,4))],1); im=on(im); im=Image.fromarray(im); ImageDraw.Draw(im).text((3,2),x['id'],fill=(255,255,0)); T.append(np.array(im))
while len(T)%per: T.append(np.zeros_like(T[0]))
A=np.concatenate([np.concatenate(T[i:i+per],1) for i in range(0,len(T),per)],0); Image.fromarray(A).save(out); print(A.shape)
