"""a figure as palette numbers instead of colours: class*5+shade, so the game can dress and colour one drawing any way"""
from lib import *
KEY=pal('#c98d5e','#6b4a2f','#7a3a3a','#3f5f8a','#4f8a4a',lea='#5a4632',met='#d9a93f',wht='#e9e2d0'); KEY[13]=ramp('#a8b0b8')
KEYEYE=(64,140,250)
IDX={}
for k,r in KEY.items():
    for t,c in enumerate(r): assert tuple(c) not in IDX,(k,t,c,IDX.get(tuple(c))); IDX[tuple(c)]=k*5+t+1
def to_index(img,miss=None):
    a=img[...,3]>0; out=np.zeros(img.shape[:2],np.uint8); px=img[...,:3][a]; u,inv=np.unique(px,axis=0,return_inverse=True)
    lut=[]
    for c in u:
        c=tuple(int(x) for x in c); v=IDX.get(c)
        if v is None and miss is not None: miss[c]=miss.get(c,0)+1
        lut.append(v or 0)
    out[a]=np.array(lut)[inv.ravel()]; return out
