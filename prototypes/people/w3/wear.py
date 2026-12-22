"""clothes as solids, plain on purpose: the drawing tool adds folds and trim"""
from rig import *
def legs(infl=.012,top=.56,bot=.03,flare=0):
    def f(P):
        ds=[smin(thigh(P,s),shin(P,s)-flare*np.clip((.3-P[2])/.25,0,1),.015)-infl for s in(1,-1)]
        return np.maximum(np.maximum(smin(np.minimum(*ds),pelvis(P)-infl*.8,.02),P[2]-top),bot-P[2])
    return f
def shoes(infl=.01,top=.075,sole=.012):
    def f(P):
        d=np.minimum(*[np.maximum(smin(shin(P,s),foot(P,s),.02)-infl,P[2]-top) for s in(1,-1)]); return np.maximum(d,-.012-P[2])
    return f
def top_(infl=.016,z0=.46,arms=.013,wrist_=.475,hem=.0,short=False):
    """a shirt or jacket: body to z0, sleeves to the wrist (short: to above the elbow)"""
    def f(P):
        b=smin(torso(P)-infl,pelvis(P)-infl-hem,.03); b=np.maximum(b,z0-P[2]); b=np.maximum(b,P[2]-.762)
        ds=[]
        for s in(1,-1):
            a=smin(uarm(P,s),farm(P,s),.015)-arms; a=np.maximum(a,(.6 if short else wrist_)-P[2]); a=smax(a,(P[2]-(.768-.256*np.maximum(np.abs(P[0])-.06,0)))*.9,.02); ds.append(a)
        return smin(b,np.minimum(*ds),.018) if arms is not None else b
    return f
def vest(infl=.02,z0=.48,z1=.75):
    return lambda P: np.maximum(np.maximum(smin(torso(P)-infl,pelvis(P)-infl,.03),z0-P[2]),P[2]-z1)
def collar(r=.05,z=.755,h=.022,open_=True): return lambda P: np.maximum(rcone(P,(0,.006,z-h),(0,.004,z+h),r+.012,r),np.abs(P[2]-z)-h)
def hood_down(): return lambda P: smin(ell(P,(0,.072,.735),(.082,.045,.05)),ell(P,(0,.03,.752),(.078,.06,.022)),.02)
def skirt_(z0=.55,z1=.3,r0=.085,r1=.15,sy=.8,folds=.004,n=9): return lambda P: skirt(P,z0,z1,r0,r1,sy,folds,n)
def slab(c,r,round_=.006): return lambda P: np.maximum(np.maximum(np.abs(P[0]-c[0])-r[0],np.abs(P[1]-c[1])-r[1]),np.abs(P[2]-c[2])-r[2])-round_
def front(fn,x,z0,z1,infl=.004): return lambda P: np.maximum(np.maximum(fn(P)-infl,np.abs(P[0])-x),np.maximum(np.maximum(z0-P[2],P[2]-z1),P[1]+.01))
def belt(z=.545,h=.012,infl=.024): return lambda P: np.maximum(np.maximum(smin(torso(P),pelvis(P),.03)-infl,np.abs(P[2]-z)-h),-1)
skin=('skin',1,lambda P: body(P))
# the head goes: heads are their own drawings, only the neck shows
def nohead(P): 
    d=smin(torso(P),neck(P),.025)
    for s in(1,-1): d=smin(smin(d,np.maximum(arm(P,s),(P[2]-(.752-.256*np.maximum(np.abs(P[0])-.06,0)))*.9),.025),leg(P,s),.025)
    return np.maximum(d,P[2]-.80)
skin=('skin',1,nohead)
hoodie=top_(.022,.455,.018,.47,.004)
W={'hoodie':[skin,('jeans',4,legs(.013)),('shoes',8,shoes(.013)),('top',3,hoodie),('hood',3,hood_down(),'spine')]}
