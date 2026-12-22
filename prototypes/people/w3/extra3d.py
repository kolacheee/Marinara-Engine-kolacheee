"""tails, wings, more arms and other lower bodies: solids that move with the walk"""
from wardrobe import *
from rig import *
def swing(q):   # q: None standing, else walk phase 0..1
    return (0.,0.) if q is None else (np.sin(2*np.pi*q),np.cos(4*np.pi*q))
POSES={}
for v,i,p,d in CELLS: POSES[v,i]=(p,d,None if v=='stand' else (2,4,6,0)[i]/8)
def moving(fn,bt=None,kid=False):
    """fn(swing, lift) -> parts, built afresh for each step"""
    out={}; done={}
    for k,(p,d,q) in POSES.items():
        if q not in done: done[q]=mesh(fn(*swing(q)))
        out[k]=tuple(x[56:256,48:144] for x in frame(done[q],p,d,bt,kid))
    return out
def tail(pts,**k):  # points (y back, z, r) swinging sideways and up; kept inside the picture's width
    m=max(y+r for y,z,r in pts); f=min(1,.225/(m-.05)); pts=[(.05+(y-.05)*f,z,r) for y,z,r in pts]
    def f(s,l):
        P0=[(s*.10*(i/len(pts))**1.3,y,z+l*.018*(i/len(pts)),r) for i,(y,z,r) in enumerate(pts)]; return lambda P: chain(P,[p[:3] for p in P0],[p[3] for p in P0],.02),P0
    return f
def T_(name,c,pts,more=None,desc=''):
    f=tail(pts)
    def fn(s,l): t,P0=f(s,l); return [('tail',c,t,'hips')]+([(n,k,g,'hips') for n,k,g in more(P0)] if more else [])
    X[name]=dict(fn=fn,desc=desc)
X={}
T_('tcat',4,[(.07,.5,.022),(.14,.44,.02),(.2,.4,.02),(.26,.44,.02),(.28,.54,.02),(.25,.62,.016)],desc='a long slender furry blue cat tail curling upward')
T_('tfox',4,[(.07,.5,.022),(.14,.43,.046),(.22,.385,.062),(.285,.42,.06),(.31,.5,.036)],lambda q:[('tip',8,lambda P: rcone(P,(q[4][0],q[4][1]*.84,q[4][2]-.03),(q[4][0],q[4][1]*.84+.005,q[4][2]+.065),.057,.004))],desc='a big fluffy blue fox tail with a white tip pointing up')
T_('twolf',4,[(.07,.5,.024),(.12,.42,.044),(.16,.32,.05),(.18,.23,.036),(.19,.17,.01)],desc='a bushy shaggy blue wolf tail hanging down')
T_('tbunny',8,[(.1,.5,.045),(.115,.505,.045)],desc='a small round fluffy white rabbit tail')
T_('tlizard',3,[(.06,.49,.055),(.13,.38,.05),(.2,.26,.042),(.27,.16,.032),(.33,.1,.02),(.36,.09,.006)],lambda q:[('sp',7,un_(*[lambda P,a=a: rcone(P,(a[0],a[1]+.01,a[2]+a[3]*.6),(a[0],a[1]+.03,a[2]+a[3]+.035),.014,.003) for a in q[:5]]))],desc='a thick scaly red reptile tail with a row of small yellow spikes, tapering to a point')
T_('tdemon',3,[(.07,.5,.014),(.14,.42,.012),(.22,.36,.011),(.28,.4,.011),(.31,.5,.01)],lambda q:[('sp',3,lambda P: np.maximum(np.abs(P[0]-q[4][0])*1.0+np.abs(P[2]-q[4][2]-.03)*.7-.045,np.abs(P[1]-q[4][1])*1.0+np.abs(P[2]-q[4][2]-.03)*.7-.045))],desc='a thin red devil tail ending in a spade shaped tip')
T_('tcow',3,[(.07,.52,.014),(.12,.42,.013),(.14,.3,.012),(.145,.24,.012)],lambda q:[('tf',4,lambda P: rcone(P,q[3][:3],(q[3][0],q[3][1],q[3][2]-.07),.026,.008))],desc='a thin red cow tail with a blue tuft at the end')
def un_(*f): return lambda P: np.min([g(P) for g in f],0)
def two(f): return lambda P: np.minimum(f(P),f((-P[0],P[1],P[2])))
X['tbird']=dict(fn=lambda s,l:[('t',4,un_(*[lambda P,a=a: ell((P[0]*np.cos(a)+(P[2]-.5)*np.sin(a),P[1]-(.5-P[2])*.5,(P[2]-.5)*np.cos(a)-P[0]*np.sin(a)),(0,.07,-.12),(.03,.02,.12)) for a in (-.45+s*.06,0+s*.06,.45+s*.06)]),'hips')],desc='a fan of long blue bird tail feathers pointing down')
T_('tshark',3,[(.06,.48,.05),(.14,.38,.042),(.22,.3,.03),(.27,.28,.018)],lambda q:[('fin',4,lambda P: np.maximum(np.minimum(rcone(P,q[3][:3],(q[3][0],q[3][1]+.06,q[3][2]+.13),.026,.004),rcone(P,q[3][:3],(q[3][0],q[3][1]+.05,q[3][2]-.1),.024,.004)),-1))],desc='a red shark tail with a blue tail fin')
def wing(shape,c,desc,name,c2=None):
    def fn(s,l):
        a=.16*l   # a slow beat
        def one_(P): # rotate about the shoulder joint (y back)
            x,y,z=np.abs(P[0]),P[1]-.07,P[2]-.68; ca,sa=np.cos(a),np.sin(a); return shape((x*ca-y*sa*.6,y+ (x*sa)*.5,z+x*a*.35))
        return [('w',c,one_,'spine')]
    X[name]=dict(fn=fn,desc=desc)
def feathers(c,desc,name):
    """a wing of overlapping feathers: short ones over long ones, only their tips apart"""
    arm=[(.03,-.02),(.1,.06),(.17,.125),(.215,.12)]
    def at(k): k=min(max(k,0),2.999); i=int(k); f=k-i; return tuple(arm[i][q]*(1-f)+arm[i+1][q]*f for q in(0,1))
    long_=[(at(q),e) for q,e in((.2,(.055,-.2)),(.8,(.1,-.235)),(1.3,(.15,-.235)),(1.8,(.2,-.205)),(2.2,(.245,-.15)),(2.6,(.28,-.08)),(3,(.3,-.005)))]
    short=[(at(q),e) for q,e in((.2,(.06,-.1)),(.9,(.11,-.1)),(1.6,(.165,-.07)),(2.2,(.215,-.02)),(3,(.255,.05)))]
    def fn(s,l):
        a=.16*l; ca,sa=np.cos(a),np.sin(a)
        def rot(P,dy):
            x,y,z=np.abs(P[0]),P[1]-.07,P[2]-.68; x,y,z=x*ca-y*sa*.6,y+x*sa*.5,z+x*a*.35; return x,y-.02-.5*np.clip(x,0,1)-dy,z
        def fe(p,e,r,dy): return lambda P: (lambda Q: np.maximum(rcone(Q,(p[0],0,p[1]),(e[0],0,e[1]),r,r*.8),np.abs(Q[1])-.007))(rot(P,dy))
        back=[(f'f{i}',c,fe(p,e,.034,0.),'spine') for i,(p,e) in enumerate(long_)]
        top=lambda P: np.min([np.maximum(rcone(rot(P,sg*.012),(p[0],0,p[1]),(e[0],0,e[1]),.03,.024),np.abs(rot(P,sg*.012)[1])-.007) for p,e in short for sg in(1,-1)],0)
        edge=lambda P: np.min([rcone(rot(P,0),(arm[i][0],0,arm[i][1]),(arm[i+1][0],0,arm[i+1][1]),.034,.03) for i in range(3)],0)
        return back+[('cov',c,top,'spine'),('arm',c,edge,'spine')]
    X[name]=dict(fn=fn,desc=desc)
def bat(Q):
    x,y,z=Q; y=y-.02-.5*np.clip(x,0,1); bones=np.min([rcone((x,y,z),a,b,.012,r) for a,b,r in(((.02,0,0),(.16,0,.17),.012),((.16,0,.17),(.31,0,.05),.005),((.16,0,.17),(.25,0,-.1),.005),((.16,0,.17),(.13,0,-.17),.005))],0)
    top=z-(.02+x*.95); out=(x-.16)*.8+(z-.17)*1.0; 
    low=-z-.16+.05*np.abs(np.sin(x*24))+np.clip(x-.13,0,1)*.9; mem=np.max([top,out,low,.0-x,x-.31],0); return np.maximum(np.minimum(bones,mem),np.abs(y)-.012)
def fairy(Q):
    x,y,z=Q; y=y-.02-.45*np.clip(x,0,1); up=ell((x*.75-z*.66,y,x*.66+z*.75),(0.,0,.17),(.062,.012,.17)); lo=ell((x*.75+z*.66,y,-x*.66+z*.75),(0.02,0,-.12),(.045,.012,.12)); return np.maximum(np.minimum(up,lo),-x+.005)
feathers(8,'a pair of large white feathered angel wings spread behind the back','wfeather')
feathers(4,'a pair of large blue feathered bird wings spread behind the back','wraven')
def batwing(s,l):
    """a hand with a skin between its long fingers"""
    a=.16*l; ca,sa=np.cos(a),np.sin(a); wr=(.15,.2); tips=[(.315,.13),(.3,-.03),(.215,-.15),(.12,-.19),(.03,-.12)]
    def rot(P):
        x,y,z=np.abs(P[0]),P[1]-.07,P[2]-.68; x,y,z=x*ca-y*sa*.6,y+x*sa*.5,z+x*a*.35; return x,y-.02-.5*np.clip(x,0,1),z
    def skin_(i):
        A,B=tips[i],tips[i+1]
        def f(P):
            x,y,z=rot(P); d=[]; tri=[wr,A,B]; mid=((A[0]+B[0])/2,(A[1]+B[1])/2); area=(A[0]-wr[0])*(B[1]-wr[1])-(A[1]-wr[1])*(B[0]-wr[0]); sg=1 if area>0 else -1
            for p,q in((wr,A),(B,wr)): n=np.hypot(q[0]-p[0],q[1]-p[1]); d.append(-sg*((q[0]-p[0])*(z-p[1])-(q[1]-p[1])*(x-p[0]))/n)
            n=np.hypot(B[0]-A[0],B[1]-A[1]); e=-sg*((B[0]-A[0])*(z-A[1])-(B[1]-A[1])*(x-A[0]))/n; t=((x-A[0])*(B[0]-A[0])+(z-A[1])*(B[1]-A[1]))/n/n; d.append(e+.045*np.sin(np.pi*np.clip(t,0,1)))
            return np.maximum(np.max(d,0),np.abs(y)-.007)
        return f
    bone=lambda P: (lambda Q: np.min([rcone(Q,(wr[0],0,wr[1]),(t[0],0,t[1]),.013,.006) for t in tips]+[rcone(Q,(.02,0,-.02),(wr[0],0,wr[1]),.022,.014),rcone(Q,(wr[0],0,wr[1]),(wr[0]-.015,0,wr[1]+.055),.012,.003)],0))(rot(P))
    return [(f'm{i}',3,skin_(i),'spine') for i in range(4)]+[('bone',4,bone,'spine')]
X['wbat']=dict(fn=batwing,desc='a pair of large bat demon wings, dark red leathery skin stretched between long bony blue fingers, scalloped lower edge')
wing(fairy,5,'two pairs of translucent green fairy insect wings with fine veins','wfairy')
def arms2(s,l):
    f=lambda sg: (lambda P: smin(rcone(P,(.1*sg,.0,.63),(.21*sg,.0+.05*s*sg,.54),.03,.026),rcone(P,(.21*sg,.05*s*sg,.54),(.27*sg,-.05+.06*s*sg,.44),.026,.022),.012))
    hn=lambda sg:(lambda P: ell(P,(.285*sg,-.065+.06*s*sg,.415),(.026,.028,.034)))
    return [('sl',3,un_(f(1),f(-1)),'spine'),('hd',1,un_(hn(1),hn(-1)),'spine')]
X['xarms']=dict(fn=arms2,desc='a second pair of arms in red sleeves with tan hands, held out to the sides, no body')
def tent(s,l): return [('t',3,un_(*[lambda P,sg=sg,z0=z0,a=a: chain(P,[(.05*sg,.07,z0),(.14*sg,.14,z0+.05*a),(.23*sg,.13,z0+.02+.06*a+.02*s*sg),(.29*sg,.1,z0+.1*a-.02+.03*s*sg),(.27*sg,.07,z0+.16*a+.02*s)],[.03,.028,.022,.016,.006],.015) for sg in(1,-1) for z0,a in((.68,1),(.58,-1))]),'spine')]
X['xtent']=dict(fn=tent,desc='four long red tentacles growing out of the back, curling, with suckers')
# whole lower bodies, with clothes above
def naga(top):
    def fn(s,l):
        pts=[(0,0,.52,.088),(0,.0,.4,.09),(.02*s,-.01,.27,.088),(.03*s,.01,.14,.084),(-.04*s,.07,.065,.075),(-.08-.05*s,.15,.055,.06),(-.02-.09*s,.205,.045,.044),(.08-.08*s,.22,.035,.03),(.15-.05*s,.2,.03,.012)]
        t=lambda P: chain(P,[p[:3] for p in pts],[p[3] for p in pts],.03); belly=lambda P: np.maximum(t(P)-.003,np.maximum(P[1]+.045,np.abs(P[0]-.02*s)-.05))
        up=lambda P: np.maximum(nohead(P),.5-P[2]); return [('skin',1,up),('tail',3 if top!='robe' else 5,t,'hips'),('belly',8,belly,'hips')]+{'vest':[('vest',4,vest(.018,.55,.735)),('belt',7,belt(.55,.012,.03))],'robe':[('top',3,body_shirt(.016,.52)),('arms',3,wide(.024,.475)),('collar',8,un_(wrap(),wrap2())),('belt',7,belt(.55,.014,.032))]}[top]
    return fn
X['naga-vest']=dict(fn=naga('vest'),body=True,desc='a snake person, long thick scaly red serpent tail instead of legs coiling behind, white belly scales, blue sleeveless vest, yellow belt, bare tan arms',back='a snake person seen from behind, long thick scaly red serpent tail instead of legs, blue sleeveless vest, yellow belt, bare tan arms')
def taur(s,l,q=0):
    y0=.0; legsF=[]
    def leg4(x,y,ph):
        a=np.sin(2*np.pi*ph)*.075*(1 if s or l else 0); lift=max(0,np.cos(2*np.pi*ph))*.03*(1 if s or l else 0)
        return un_(lambda P: smin(rcone(P,(x,y,.36),(x,y+a*.5-.005,.2+lift),.045,.026),rcone(P,(x,y+a*.5-.005,.2+lift),(x,y+a,.05+lift),.024,.018),.01)), (lambda P: np.maximum(rcone(P,(x,y+a,.045+lift),(x,y+a-.006,.0+lift),.022,.032),-.012-P[2]))
    ph=np.arcsin(np.clip(s,-1,1))/(2*np.pi) if abs(s)>1e-6 else (0 if l>=0 else .5)
    L=[leg4(.055,-.02,ph),leg4(-.055,-.02,ph+.5),leg4(.06,.165,ph+.5),leg4(-.06,.165,ph)]
    barrel=lambda P: smin(ell(P,(0,.085,.38),(.088,.15,.088)),ell(P,(0,-.005,.44),(.085,.075,.12)),.05); tl=lambda P: chain(P,[(0,.215,.43),(.04*s,.245,.34),(.06*s,.245,.18)],[.022,.036,.01],.02)
    up=lambda P: np.maximum(nohead(P),.52-P[2])
    return [('skin',1,up),('body',4,un_(barrel,*[a for a,b in L]),'hips'),('hoof',6,un_(*[b for a,b in L]),'hips'),('tl',8,tl,'hips'),('vest',3,vest(.02,.53,.742)),('belt',7,belt(.54,.014,.034))]
X['centaur']=dict(fn=taur,body=True,desc='a centaur, blue horse body with four legs and teal hooves, white horse tail, human torso with red leather vest and yellow belt, bare tan arms',back='a centaur seen from behind, blue horse rump, white horse tail, teal hooves, human torso with red vest, bare tan arms')
def beast(foot,fur):
    """legs that stand on their toes: thigh forward, hock back"""
    def g(s_,l_):
        leg=lambda P,sd: smin(smin(rcone(P,M((.062,.01,.5),sd),M((.082,-.035,.34),sd),.082,.062),rcone(P,M((.082,-.035,.34),sd),M((.084,.06,.19),sd),.058,.032),.015),rcone(P,M((.084,.06,.19),sd),M((.084,.0,.05),sd),.03,.027),.012)
        tufts=lambda P: np.min([rcone(P,M((.09+dx,y,z),sd),M((.1+dx*1.7,y+.012,z-.055),sd),.024,.004) for sd in(1,-1) for dx,y,z in((.03,-.03,.33),(-.02,-.075,.34),(.02,.08,.2),(.03,.02,.42),(-.02,.075,.41))],0)
        lg=lambda P: np.maximum(np.minimum(smin(np.minimum(leg(P,1),leg(P,-1)),pelvis(P)-.012,.02),tufts(P) if fur else 9),np.maximum(P[2]-.545,.045-P[2]))
        hoof=lambda P: np.minimum(*[np.maximum(rcone(P,M((.084,-.0,.055),sd),M((.086,-.025,.0),sd),.027,.043),-.012-P[2]) for sd in(1,-1)])
        claw=lambda P: np.minimum(*[np.maximum(np.min([rcone(P,M((.084,.0,.04),sd),M((.086+dx,-.075,.012),sd),.032,.02) for dx in(-.028,0,.028)],0),-.012-P[2]) for sd in(1,-1)])
        nails=lambda P: np.min([rcone(P,M((.086+dx,-.085,.012),sd),M((.086+dx*1.1,-.115,.0),sd),.012,.003) for dx in(-.028,0,.028) for sd in(1,-1)],0)
        return [('furR',4,lambda P: np.maximum(lg(P),-P[0]-.004),'legs'),('furL',4,lambda P: np.maximum(lg(P),P[0]-.004),'legs')]+([('hoof',6,hoof)] if foot=='hoof' else [('foot',4,claw),('nails',8,nails)])
    return g
VEST=lambda: ('vest',3,lambda P: np.maximum(vest(.02,.52,.74)(P),-np.maximum(np.abs(P[0])-.03,P[1]+.02)))
def goatlegs(s,l): return [('skin',1,lambda P: np.maximum(nohead(P),.5-P[2]))]+beast('hoof',True)(s,l)+[VEST(),('belt',7,belt(.54,.014,.032))]
def beastkin(s,l): return [('skin',4,nohead)]+beast('paw',True)(s,l)+[('vest',3,vest(.022,.52,.745)),('skirt',3,skirt_(.54,.35,.108,.165,.95)),('belt',7,belt(.54,.03,.034)) ]
def scalekin(s,l): return [('skin',4,nohead)]+beast('paw',False)(s,l)+[('coat',3,un_(vest(.024,.5,.745))),('skirt',5,skirt_(.54,.36,.108,.16,.95)),('sh',7,un_(*[lambda P,g=g: ell(P,(.125*g,0,.72),(.06,.06,.04)) for g in(1,-1)]),'spine'),('belt',6,belt(.54,.03,.034))]
X['beastkin']=dict(fn=beastkin,body=True,desc='a furry blue beast person, shaggy blue fur arms and blue digitigrade paw legs with white claws, red leather vest and red kilt, yellow belt',back='a furry blue beast person from behind, shaggy blue fur arms and blue digitigrade paw legs, red leather vest and red kilt, yellow belt')
X['scalekin']=dict(fn=scalekin,body=True,desc='a scaly blue lizard person, scaly blue arms and blue digitigrade clawed legs with white claws, red tunic, green kilt, yellow shoulder armor, teal belt',back='a scaly blue lizard person from behind, scaly blue arms and blue digitigrade clawed legs, red tunic, green kilt, yellow shoulder armor')
X['satyr']=dict(fn=goatlegs,body=True,desc='a satyr, shaggy blue furry goat legs with teal hooves, open red vest over a bare tan chest, yellow belt, bare tan arms',back='a satyr from behind, shaggy blue furry goat legs with teal hooves, red vest, yellow belt, bare tan arms')
X['mermaid-gown']=dict(fn=lambda s,l:[('skin',1,lambda P: np.maximum(nohead(P),.5-P[2])),('tail',5,lambda P: chain(P,[(0,0,.54),(0,0,.4),(.01*s,.0,.24),(.02*s,.02,.1)],[.088,.096,.07,.045],.03),'hips'),('fin',4,lambda P: np.maximum(np.minimum(*[rcone(P,(.02*s,.03,.09),((.13)*g+.02*s,.02,.012),.034,.05) for g in(1,-1)]),-.012-P[2]),'hips'),('top',3,vest(.014,.62,.71)),('belt',7,belt(.545,.01,.03)),('sh',8,lambda P: np.minimum(*[ell(P,(.045*g,-.07,.675),(.036,.022,.03)) for g in(1,-1)]),'spine')],body=True,desc='a mermaid standing upright on her scaly green fish tail with a wide blue tail fin on the ground, red wrap top with white seashells, yellow belt, bare tan arms and belly',back='a mermaid from behind standing upright on her scaly green fish tail with a wide blue tail fin, red wrap top, bare tan arms and back')
if __name__=='__main__':
    from multiprocessing import Pool; import pickle
    D='/home/user/ow/spr/w3/xbase'; os.makedirs(D,exist_ok=True); w=sys.argv[1:]
    pickle.dump({n:{k:v for k,v in q.items() if k!='fn'} for n,q in X.items()},open('/home/user/ow/spr/w3/xmeta.pkl','wb'))
    def go(n):
        try: pickle.dump(moving(X[n]['fn']),open(f'{D}/{n}.pkl','wb')); return ''
        except Exception as e: return n+repr(e)
    with Pool(3) as p: print([x for x in p.map(go,[n for n in X if (n in w) or (not w and not os.path.exists(f'{D}/{n}.pkl'))],chunksize=1) if x])
