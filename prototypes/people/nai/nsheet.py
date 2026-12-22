"""our figures as a coloured sheet for the drawing tool, and back: 15 frames in three pictures"""
import sys,os; sys.path[:0]=['/home/user/ow/spr','/home/user/ow/spr/nai']
from lib import *
from nai import *
from w1 import COL,L,paint
ROWS={'stand':3,'walk-front':4,'walk-side':4,'walk-back':4}
def base(o,mp={},edit=None):
    """-> {(view, i): (class, tone)} of an outfit, its classes renamed"""
    out={}
    for v,n in ROWS.items():
        for i in range(n):
            c,t=[x.copy() for x in r34.B[(o,v)][i][:2]]; b=c.copy()
            for k,w in mp.items(): b[c==k]=w
            if edit: b,t=edit(v,i,b,t)
            out[v,i]=(b,t)
    return out
def rows_of(B):
    a=np.max([(c>0).any(1) for c,_ in B.values()],0); y=np.nonzero(a)[0]; return y.min(),y.max()+1
def grid(B,keys,cols,rows,k,size):
    """keys laid out in a grid; each cell 96 wide, `h` high from row y0; -> picture, places"""
    y0,y1=rows_of(B); W,H=size; cw=W//cols; ch=H//rows; im=np.full((H,W,3),(255,0,255),np.uint8); at={}
    h=min(ch//k,200); top=max(0,min(y1+3-h if y1-y0+6>h else (y0+y1-h)//2, 200-h))
    for j,q in enumerate(keys):
        r,c=divmod(j,cols); p=np.kron(paint(B[q])[top:top+h],np.ones((k,k,1),np.uint8)); x=c*cw+(cw-96*k)//2; y=r*ch
        im[y:y+p.shape[0],x:x+96*k]=p; at[q]=(x,y,top,h,k)
    return Image.fromarray(im),at
