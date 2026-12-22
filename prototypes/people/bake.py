"""bake looks: one 8-bit PNG per look, 7 columns (stand, breath, blink, 4 walk) x 3 rows (front, side, back) of 128x216,
each pixel a palette number (see index.py). usage: bake.py <out dir> <looks.json>"""
import sys,json; sys.path.insert(0,'/home/user/ow/spr')
from index import *
from multiprocessing import Pool
CW,CH_=128,216
def look_props(L):
    return [r34.prop_way(k,'oak-brass') for k in L.get('props',())]
def sheet(L):
    miss={}; h=mk(L['face'],L['hair'],L.get('beard'),tuple(L.get('orn',())))
    r34.CH['_b']=dict(head=h,o=L['outfit'],p=KEY,eye=KEYEYE,props=[])
    out=np.zeros((CH_*3,CW*7),np.uint8); clip=0
    pr=look_props(L); 
    for p in pr:         # an aid keeps the wearer's palette numbers: wood 6, metal 7, seat 3/4
        for cells in p.values():
            if isinstance(cells,list):
                for c in cells: c['pal']={}
    r34.CH['_b']['props']=pr
    for r,(v,s) in enumerate([(0,'walk-front'),(1,'walk-side'),(2,'walk-back')]):
        cs=[r34.get('_b','stand',v),r34.get('_b','stand',v,1),r34.get('_b','stand',v,0,True)]+[r34.get('_b',s,i) for i in range(4)]
        cs=[pins(c) for c in cs]
        bot=[np.nonzero(c[...,3].any(1))[0].max() for c in cs]; b0=bot[0]; bw=max(bot[3:])
        for k,c in enumerate(cs):
            sh=255-(b0 if k<3 else bw); a=to_index(c,miss)      # stand and walk both on the ground
            if sh>0: a=np.concatenate([np.zeros((sh,192),np.uint8),a[:-sh]])
            clip+=int((a[:256-CH_]>0).sum()+(a[:,:32]>0).sum()+(a[:,160:]>0).sum())
            out[r*CH_:(r+1)*CH_,k*CW:(k+1)*CW]=a[256-CH_:,32:160]
    return out,clip,miss
def job(a):
    d,L=a; o,clip,miss=sheet(L); Image.fromarray(o,'L').save(f"{d}/{L['id']}.png",optimize=True)
    return L['id'],clip,miss,os.path.getsize(f"{d}/{L['id']}.png")
def colour(o,p,eye=(64,140,250)):
    lut=np.zeros((256,4),np.uint8)
    for k,r in p.items():
        for t,c in enumerate(r): lut[k*5+t+1]=(*c,255)
    lut[71]=(36,22,31,255); m=lambda a,b,t:tuple(int(round(a[i]*(1-t)+b[i]*t)) for i in range(3))
    lut[73]=(*eye,255); lut[72]=(*m(eye,(30,22,30),.3),255); lut[74]=(*m(p[1][1],(150,50,60),.45),255); lut[75]=(250,247,242,255); return lut[o]
IDX[(36,22,31)]=71; IDX[(54,105,184)]=72; IDX[(64,140,250)]=73; IDX[(118,44,49)]=74; IDX[(250,247,242)]=75; IDX[(56,22,28)]=6
if __name__=='__main__':
    d,lk=sys.argv[1:3]; os.makedirs(d,exist_ok=True); L=json.load(open(lk)); tot=0
    with Pool(4) as p:
        for i,c,m,s in p.imap_unordered(job,[(d,x) for x in L]):
            tot+=s
            if c or m: print(i,'clipped px',c,'unknown colours',m)
    print(len(L),'looks',tot//1024,'KB')
