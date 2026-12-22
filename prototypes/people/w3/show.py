"""contact sheet in the game's own colours: show.py <set> <baked dir> <out.png> [per row] [from] [to]"""
import sys,json,subprocess,os,numpy as np; from PIL import Image,ImageDraw
st,d,out=sys.argv[1:4]; per=int(sys.argv[4]) if len(sys.argv)>4 else 3; a,b=(int(sys.argv[5]),int(sys.argv[6])) if len(sys.argv)>6 else (0,999)
lk=f'/home/user/ow/spr/w3/looks/{st}.json'; subprocess.run(['node','/home/user/ow/spr/w3/pal.mjs',st,lk,f'/tmp/pal-{st}.json'],check=True); P=json.load(open(f'/tmp/pal-{st}.json')); T=[]
bg=np.array([106,120,112])
for L in json.load(open(lk))[a:b]:
    f=f"{d}/{L['id']}.png"
    if not os.path.exists(f): continue
    o=np.array(Image.open(f)); c=lambda r,k:o[r*216:(r+1)*216,k*128:(k+1)*128]; ims=[]
    for n,q in enumerate(((0,0),(1,0),(2,0),(1,3),(1,5),(0,4))):
        p=np.array(P[L['id']][n//4],np.uint8).reshape(256,4); x=p[c(*q)]; ims.append(np.where(x[...,3:]>0,x[...,:3],bg).astype(np.uint8)[30:,10:118])
    im=Image.fromarray(np.concatenate(ims,1)); ImageDraw.Draw(im).text((3,2),L['id']+' '+L['race'],fill=(255,255,0)); T.append(np.array(im))
while len(T)%per: T.append(np.zeros_like(T[0]))
Image.fromarray(np.concatenate([np.concatenate(T[i:i+per],1) for i in range(0,len(T),per)],0)).save(out); print(len(T))
