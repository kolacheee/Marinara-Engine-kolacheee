"""which side of each piece faces the light (the game's sun stands to the left): 0 even, 1 lit, 2 turned away. The number is
written into the drawing (palette number + 76 a level), so the light costs nothing while playing; a mirrored figure swaps 1 and 2"""
import numpy as np; from scipy import ndimage as ndi
LV=76
def dist(wall,dx,dy,n):
    H,W=wall.shape; d=np.full((H,W),n,float); Y,X=np.mgrid[:H,:W]
    for s in range(n,0,-1):
        y=np.clip(np.round(Y+dy*s).astype(int),0,H-1); x=np.clip(np.round(X+dx*s).astype(int),0,W-1); d=np.where(wall[y,x],s-1,d)
    return d
def levels(I,ink=71):
    """I: one figure, 2x2 dots"""
    q=I>0
    if not q.any(): return np.zeros(I.shape,np.uint8)
    oy=int(np.nonzero(q.any(1))[0][0])%2; ox=int(np.nonzero(q.any(0))[0][0])%2
    J=np.pad(I,((oy,oy),(ox,ox))); D=J[::2,::2]; wall=(D==0)|(D==ink)
    a=dist(wall,-1,-.4,8); b=dist(wall,1,.4,8); f=(b-a)/(a+b+1.5); L=np.where(f>.36,1,np.where(f<-.36,2,0)); L[wall]=0
    # small spots are noise; each dot goes with most of its neighbours
    v=np.stack([ndi.convolve(((L==k)&~wall).astype(int),np.array([[1,2,1],[1,2,1],[1,2,1]]),mode='constant') for k in range(3)]); L=np.where(wall,0,v.argmax(0))
    for k in(1,2):
        l,n=ndi.label(L==k,np.ones((3,3)))
        if n: sz=ndi.sum(L==k,l,range(n+1)); L=np.where((L==k)&(np.asarray(sz)[l]<7),0,L)
    U=np.kron(L,np.ones((2,2),int))[:J.shape[0],:J.shape[1]]; return U[oy:oy+I.shape[0],ox:ox+I.shape[1]].astype(np.uint8)
def light(sheet,cw=128,ch=216):
    o=sheet.copy()
    for y in range(0,o.shape[0],ch):
        for x in range(0,o.shape[1],cw):
            I=o[y:y+ch,x:x+cw]; L=levels(I); m=(I>0)&(I<71); o[y:y+ch,x:x+cw]=np.where(m,I+LV*L,I).astype(np.uint8)
    return o
def tint(c,L,skin):   # the same colours as litColour() in people.js, for the party's sheets
    c=(c.astype(float)/255)**2.2; w={1:(1.32,1.2,1.),2:(.64,.5,.5) if skin else (.36,.4,.54)}[L]; return (np.clip(c*w,0,1)**(1/2.2)*255+.5).astype(int)
def weave(im,I,seed=0):   # cloth and leather are not smooth (weave() in people.js)
    H,W=I.shape; Y,X=np.mgrid[:H,:W]; r=np.modf(np.abs(np.sin((X//2+seed)*12.99+(Y//4+seed)*78.23)*437.5))[0]; m=(r<.34)&np.isin((I.astype(int)-1)//5,(3,4,6,8))&(I>0)&(I<71)
    im[m,:3]=((im[m,:3].astype(float)/255)**2.2*.86)**(1/2.2)*255+.5; return im
