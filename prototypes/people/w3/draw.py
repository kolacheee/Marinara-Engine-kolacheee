"""base cells -> the drawing tool -> class maps. Three passes over the 15 frames: the whole set at once (one design), then
each side again at twice the size (fine pixels)"""
import sys,os; sys.path[:0]=['/home/user/ow/spr','/home/user/ow/spr/nai']
import numpy as np; from PIL import Image; from nai import i2i; 
COL={1:['#8a4f3a','#b5714f','#dfa878','#f2c79c'],2:['#3a1c4a','#6a3a86','#9a5cc0','#c896e6'],3:['#6e1018','#a81c22','#d8302c','#f0604c'],4:['#1c2a66','#2a469c','#3c66c8','#6c98ec'],5:['#1c5a26','#2f8a38','#4ab04c','#86d47c'],6:['#10505c','#1c7f8c','#2ca6b4','#70d4dc'],7:['#8a5a10','#c08a1c','#f0c030','#fce888'],8:['#7c7c8c','#b4b4c0','#dcdce4','#fafafa'],9:['#140c10']*4,13:['#6a6458','#948c7c','#c4baa4','#ece4d0']}
L=np.zeros((14,4,3),np.uint8)
for k_,v_ in COL.items():
    for i_,c_ in enumerate(v_): L[k_,i_]=[int(c_[j:j+2],16) for j in (1,3,5)]
def paint(c):
    z=np.full(c[0].shape+(3,),(255,0,255),np.uint8); m=c[0]>0; z[m]=L[c[0][m],c[1][m]]; return z
KEYS=[('stand',0),('stand',1),('stand',2)]+[(f'walk-{d}',i) for d in('front','side','back') for i in range(4)]
ORDER=[('stand',0),('walk-front',0),('walk-front',1),('walk-front',2),('walk-front',3),('stand',1),('walk-side',0),('walk-side',1),('walk-side',2),('walk-side',3),('stand',2),('walk-back',0),('walk-back',1),('walk-back',2),('walk-back',3)]
MG=(255,0,255)
def lay(I,keys,cols,k,size,y0,h):
    """I: key -> (200,96,3) pictures"""
    W,H=size; cw=W//cols; rows=-(-len(keys)//cols); ch=H//rows; im=np.full((H,W,3),MG,np.uint8); at={}
    for j,q in enumerate(keys):
        r,c=divmod(j,cols); p=np.kron(I[q][y0:y0+h],np.ones((k,k,1),np.uint8)); x=c*cw+(cw-96*k)//2; y=r*ch+(ch-h*k)//2
        yy=max(0,y); im[yy:y+p.shape[0],max(0,x):x+96*k]=p[yy-y:,max(0,-x):]; at[q]=(x,y)
    return Image.fromarray(im),at
def cut(im,at,k,y0,h):
    a=np.array(im.convert('RGB')); out={}
    for q,(x,y) in at.items():
        z=np.full((200*k,96*k,3),MG,np.uint8); ys=max(0,y); ye=min(a.shape[0],y+h*k); xs=max(0,x); xe=min(a.shape[1],x+96*k)
        z[y0*k+ys-y:y0*k+ye-y,xs-x:xe-x]=a[ys:ye,xs:xe]; out[q]=z
    return out
def small(z,k):   # each dot = the median of its block
    return np.median(z.reshape(200,k,96,k,3).transpose(0,2,1,3,4).reshape(200,96,k*k,3),2).astype(np.uint8)
import colorsys
from scipy import ndimage as ndi
def lab(rgb):
    c=np.asarray(rgb,float)/255; c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92); x=c@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]])/np.array([.9505,1,1.089]); f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116)
    return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
FAM={1:(62,22,32),3:(45,52,32),4:(42,8,-42),5:(52,-38,30),6:(52,-24,-14),7:(76,8,62),8:(86,0,0),2:(38,34,-40),13:(70,2,14)}      # Lab the families were painted in
def ground(z,b):
    z=z.astype(int); r,g,bl=z[...,0],z[...,1],z[...,2]; mg=np.minimum(r,bl)-g; bg=(mg>105)&(np.abs(r-bl)<115)
    bg|=~ndi.binary_dilation(b>0,np.ones((3,3)),iterations=9)
    fringe=(mg>40)&(np.abs(r-bl)<95)&ndi.binary_dilation(bg,np.ones((3,3)),iterations=2)&~bg; fg=~bg; l,n=ndi.label(fg,np.ones((3,3)))
    if n>1:
        for k,q in enumerate(ndi.sum(fg,l,range(1,n+1)),1):
            if q<30: fg[l==k]=False
    return fg,fringe
def read_group(Z,B,kinds):
    """cells drawn in one picture: what each family looks like is learned from where the base has it, then every dot goes to
    the family it looks like, with a pull to the one that stood there"""
    ks=[k for k in kinds if k!=9]; P={q:(lab(Z[q]),)+ground(Z[q],B[q]) for q in Z}; cen={}
    for k in ks:
        v=[P[q][0][ndi.binary_erosion(B[q]==k,iterations=2)&P[q][1]] for q in Z]; v=np.concatenate(v); w=np.concatenate([P[q][0][(B[q]==k)&P[q][1]] for q in Z]); v=v if len(v)>40 else w; v=v[v[:,0]>24] if len(v) else v
        f=np.array(FAM[k],float)
        if len(v)>12:
            # the part of that region that looks like the family at all (a buckle drawn over cloth is not cloth)
            d=np.hypot(v[:,1]-f[1],v[:,2]-f[2]); v=v[d<=np.percentile(d,65)]; f=.75*np.median(v,0)+.25*f if len(v)>60 else .5*np.median(v,0)+.5*f
        cen[k]=f
    out={}
    for q in Z:
        A,fg,fr=P[q]; b=B[q]; Lx=A[...,0]; ch=np.hypot(A[...,1],A[...,2]); cost=[]
        for k in ks:
            f=cen[k]; cf=np.hypot(f[1],f[2]); dist=ndi.distance_transform_edt(b!=k) if (b==k).any() else np.full(b.shape,40.)
            # hue apart, softened in the shadows where every colour greys; chroma apart; light only against white
            dh=2*np.sqrt(np.maximum(ch*cf,0))*np.abs(np.sin((np.arctan2(A[...,2],A[...,1])-np.arctan2(f[2],f[1]))/2)); dc=np.abs(ch-cf*np.clip(Lx/max(f[0],1),.35,1.15))
            c=dh*1.3+dc*.7+np.minimum(dist,12)*1.6
            if k in(8,): c=c+np.maximum(0,52-Lx)*.5
            if k==1: c=c+np.maximum(0,f[0]-22-Lx)*.7+np.maximum(0,dist-2)*SKINPULL
            cost.append(c)
        cost=np.array(cost); K=np.array(ks); cost=np.stack([ndi.gaussian_filter(x,.55) for x in cost]); c=K[cost.argmin(0)]; c=np.where((Lx<19)|fr,9,c); c=np.where(fg,c,0)
        for _ in range(2):
            for k in ks:
                m_=c==k; l,n=ndi.label(m_)
                if not n: continue
                sz=ndi.sum(m_,l,range(n+1)); tiny=m_&(sz[l]<(4 if k in(7,8,5) else 9))
                if tiny.any():
                    v=np.stack([ndi.convolve(((c==x)&~tiny).astype(int),np.ones((3,3),int),mode='constant') for x in ks]); c=np.where(tiny&(v.max(0)>0),K[v.argmax(0)],np.where(tiny,9,c))
        # black poured into the shadows belongs to the cloth it lies on; only lines stay black
        nine=c==9; fat=ndi.binary_dilation(ndi.binary_opening(nine,np.ones((3,3))),np.ones((3,3)))&nine&ndi.binary_erosion(c>0,np.ones((3,3)),iterations=1); solid=(c>0)&~nine
        if FATRULE and fat.any() and solid.any(): ix=ndi.distance_transform_edt(~solid,return_indices=True)[1]; c=np.where(fat,c[ix[0],ix[1]],c); Lx=np.where(fat,10,Lx)
        out[q]=(c.astype(np.uint8),Lx)
    # shades: the plain colour is a family's commonest light level in this picture; two shades below, one above
    T={q:np.zeros((200,96),np.uint8) for q in Z}
    for k in ks:
        v=np.concatenate([Lx[c==k] for c,Lx in out.values()])
        if len(v)<8: continue
        h,e=np.histogram(v,bins=44,range=(12,100)); h=ndi.gaussian_filter1d(h.astype(float),1.3); mid=e[h.argmax()]+1; lo,hi=np.percentile(v,3),np.percentile(v,98)
        if (v>mid+3).mean()>.5: mid=np.median(v)
        th=(mid-max(12,(mid-lo)*.66),mid-max(5,(mid-lo)*.27),mid+max(5,(hi-mid)*.45))
        for q,(c,Lx) in out.items(): x=c==k; T[q][x]=np.digitize(Lx[x],th)
    return {q:(out[q][0],T[q]) for q in Z}
def rim(c,t):
    """every figure has its dark outline: a coloured dot on the edge with no dark one outside it goes dark"""
    c=c.copy(); e=(c>0)&(c!=9)&ndi.binary_dilation(c==0,ndi.generate_binary_structure(2,1)); c[e]=9; return c,np.where(c==9,0,t).astype(np.uint8)
SKINPULL=5
FATRULE=True     # off for heads: black eyes and visors are meant
VIEWS=[('front',ORDER[:5]),('side',ORDER[5:10]),('back',ORDER[10:])]
NEGC="blurry, text, watermark, hair, face, head, extra arms, extra legs, weapon, gradient background, shadow on ground"
def make(name,C,desc,back=None,seed=3,s1=.45,s2=.5,out='/home/user/ow/spr/w3/out',neg=NEGC,again=False,who='headless mannequin',hands=', bare tan hands'):
    os.makedirs(out,exist_ok=True); kinds=sorted({int(k) for c,_ in C.values() for k in np.unique(c)}-{0,9}); I={q:paint(C[q]) for q in C}
    ys=np.nonzero(np.max([(c>0).any(1) for c,_ in C.values()],0))[0]; y1=min(200,ys.max()+4); h=max(100,min(158,y1-max(0,ys.min()-6))); y0=y1-h
    a,at=lay(I,ORDER,5,2,(960,1088 if h>150 else 960),y0,h); base="pixel art, {}"+who+", plain magenta background, black outline, {}wearing {}, flat cel shading, crisp folds"+hands
    f1=f'{out}/{name}-1.png'
    if again or not os.path.exists(f1): i2i(a,base.format("sprite sheet, 3 rows of 5, first row front view, second row side view, third row seen from behind, walk cycle, ","",desc),f1,s1,seed,neg=neg)
    J=cut(Image.open(f1),at,2,y0,h); J={q:small(J[q],2) for q in J}; Z={}; T={}
    for v,row in VIEWS:
        for j,g in enumerate((row[:3],[row[3],row[4],row[0]])):
            big=h<=140; b,bt=lay(J,g,3,5 if big else 4,(1472,704) if big else (1152,640 if h<=160 else 832),y0,h); k=5 if big else 4
            f2=f'{out}/{name}-{v}{j}.png'
            if again or not os.path.exists(f2): i2i(b,base.format({'front':'front view, ','side':'side view, profile, ','back':'seen from behind, back view, '}[v],'standing and walking, ',back if v=='back' and back else desc),f2,s2,seed,neg=neg)
            D=cut(Image.open(f2),bt,k,y0,h); D={q:small(D[q],k) for q in g}; r=read_group(D,{q:C[q][0] for q in g},kinds)
            for q in g:
                if q not in T: T[q]=rim(*r[q]); Z[q]=D[q]
    return T,Z
def view(T,Z,f,rows=1):
    A=[]
    for v,row in VIEWS: A.append(np.concatenate([np.concatenate([Z[q][44:],paint(T[q])[44:]],1) for q in row],1))
    Image.fromarray(np.concatenate(A,0)).save(f)
