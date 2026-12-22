import sys,os; sys.path[:0]=['/home/user/ow/spr','/home/user/ow/spr/nai']; os.chdir('/home/user/ow/fig/art-drop/figures/r36-stand')
import cachewrap,bodies,numpy as np;from PIL import Image;from nai import *
from scipy import ndimage as ndi
COL={1:['#8a4f3a','#b5714f','#dfa878','#f2c79c'],3:['#6e1018','#a81c22','#d8302c','#f0604c'],4:['#1c2a66','#2a469c','#3c66c8','#6c98ec'],5:['#1c5a26','#2f8a38','#4ab04c','#86d47c'],6:['#10505c','#1c7f8c','#2ca6b4','#70d4dc'],7:['#8a5a10','#c08a1c','#f0c030','#fce888'],8:['#7c7c8c','#b4b4c0','#dcdce4','#fafafa'],9:['#140c10']*4}
L=np.zeros((10,4,3),np.uint8)
for k,v in COL.items():
    for i,c in enumerate(v): L[k,i]=[int(c[j:j+2],16) for j in (1,3,5)]
def paint(c):
    z=np.full(c[0].shape+(3,),(255,0,255),np.uint8); m=c[0]>0; z[m]=L[c[0][m],c[1][m]]; return z
def load(o,s): return bodies.load_sheet(f'codex38o/{o}-{s.replace("walk-","walk2-")}.png',s)[0]
def recol(c,mp,sleeve=True):
    a,t=c[0].copy(),c[1].copy(); b=a.copy()
    for k,v in mp.items(): b[a==k]=v
    return b,t
H=None
if __name__!='__main__': pass
def head(z,s,i):   # bald head for context, from the guide sheet
    g=np.array(Image.open(f'out/body-guide-{s}.png').convert('RGB')); return g
if __name__=='__main__':
    for o in ('o9',):
        cs=load(o,'walk-side'); print(cs[0][0].shape, bodies.META['walk-side'])
        out=[]
        for i,c in enumerate(cs):
            b,t=recol(c,{8:3,6:3,5:4,3:8,7:3})
            # forearms: skin away from the hand -> sleeve
            out.append(paint((b,t)))
        A=np.concatenate(out,1); im=Image.fromarray(A).resize((A.shape[1]*3,A.shape[0]*3),0); print(im.size)
        im.crop((0,0,1152,576)).save('/home/user/ow/spr/nai/wb.png')
